import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { PrinterSceneController } from '../types/simulator.types';

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

function detectSoftwareGl(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createBuildPlateTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#251138';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle PEI texture grain
    ctx.fillStyle = 'rgba(242,244,250,0.03)';
    for (let i = 0; i < 650; i++) {
      const x = hash(i * 1.7) * 512;
      const y = hash(i * 3.1) * 512;
      ctx.fillRect(x, y, 2, 2);
    }

    // Print it Yellow grid
    ctx.strokeStyle = 'rgba(255, 204, 9, 0.24)';
    ctx.lineWidth = 1;
    const step = 32;
    for (let p = step; p < 512; p += step) {
      ctx.beginPath();
      ctx.moveTo(p, 24);
      ctx.lineTo(p, 488);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(24, p);
      ctx.lineTo(488, p);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(255, 204, 9, 0.78)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(24, 24, 464, 464);

    // Subtle center origin mark
    ctx.strokeStyle = 'rgba(255, 204, 9, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(238, 256);
    ctx.lineTo(274, 256);
    ctx.moveTo(256, 238);
    ctx.lineTo(256, 274);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
    g.addColorStop(0, 'rgba(17, 32, 54, 0.24)');
    g.addColorStop(0.55, 'rgba(17, 32, 54, 0.08)');
    g.addColorStop(1, 'rgba(17, 32, 54, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(c);
}

function gearShape(r0: number, r1: number, hole: number, teeth: number): THREE.Shape {
  const s = new THREE.Shape();
  const n = teeth * 4;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = i % 4 < 2 ? r1 : r0;
    if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const h = new THREE.Path();
  h.absarc(0, 0, hole, 0, Math.PI * 2, true);
  s.holes.push(h);
  return s;
}

function nonIdx(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const x = g.index ? g.toNonIndexed() : g;
  x.deleteAttribute('uv2');
  return x;
}

function mergeList(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  return mergeGeometries(list.map(nonIdx));
}

// Pre-allocated scratch math helpers (Zero GC inside render loop)
const _v1 = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3(1, 1, 1);

export function mountPrinterScene(
  container: HTMLElement,
  onUserOrbitChange?: (hasOrbited: boolean) => void,
  onContextLossChange?: (lost: boolean) => void
): PrinterSceneController {
  const isSoftwareGl = detectSoftwareGl();

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setPixelRatio(
    isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
  );
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const canvas = renderer.domElement;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.style.cursor = 'grab';
  canvas.style.touchAction = 'none';
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.72;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(25, 1, 0.1, 100);

  // Warm studio key light + Cool hemisphere fill + Subtle rim light
  const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.25);
  keyLight.position.set(5.2, 9.2, 6.4);
  keyLight.castShadow = !isSoftwareGl;
  if (!isSoftwareGl) {
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, {
      left: -4.5,
      right: 4.5,
      top: 4.5,
      bottom: -4.5,
      near: 1,
      far: 22,
    });
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight, keyLight.target);

  const hemiFill = new THREE.HemisphereLight(0xdfebf7, 0xeae1d3, 0.78);
  scene.add(hemiFill);

  const rimLight = new THREE.DirectionalLight(0xc2d8f0, 0.85);
  rimLight.position.set(-5.5, 4.2, -5.0);
  scene.add(rimLight);

  // Subtle warm point glow under nozzle tip
  const nozzleGlow = new THREE.PointLight(0xffb454, 0.45, 1.8, 2);
  scene.add(nozzleGlow);

  // Print it PBR palette (cool off-white ceramic, deep plum anodized steel, brand yellow)
  const ceramicWhite = new THREE.MeshPhysicalMaterial({
    color: 0xf2f4fa,
    roughness: 0.32,
    metalness: 0.04,
    clearcoat: 0.5,
    clearcoatRoughness: 0.22,
  });
  const darkAnodized = new THREE.MeshStandardMaterial({
    color: 0x3b1d55,
    roughness: 0.34,
    metalness: 0.68,
  });
  const polishedSteel = new THREE.MeshStandardMaterial({
    color: 0xd6dce8,
    roughness: 0.16,
    metalness: 0.92,
  });
  const brassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffcc09,
    roughness: 0.24,
    metalness: 0.72,
    clearcoat: 0.45,
  });
  const filamentGold = new THREE.MeshPhysicalMaterial({
    color: 0xffcc09,
    roughness: 0.32,
    metalness: 0.15,
    clearcoat: 0.4,
  });
  const peiTex = createBuildPlateTexture(renderer.capabilities.getMaxAnisotropy());
  const peiMat = new THREE.MeshStandardMaterial({
    map: peiTex,
    roughness: 0.44,
    metalness: 0.3,
  });
  const partPrintedMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b1d55,
    roughness: 0.36,
    metalness: 0.12,
    clearcoat: 0.28,
  });
  const nozzleTipEmissive = new THREE.MeshStandardMaterial({
    color: 0xffcc09,
    roughness: 0.22,
    metalness: 0.85,
    emissive: 0xffaa00,
    emissiveIntensity: 0.35,
  });

  // Subtle Fresnel architectural glass enclosure panels
  const fresnelGlass = new THREE.MeshPhysicalMaterial({
    color: 0xeaf4f8,
    roughness: 0.05,
    metalness: 0,
    transparent: true,
    opacity: 0.18,
    depthWrite: false,
    side: THREE.DoubleSide,
    envMapIntensity: 1.35,
  });
  fresnelGlass.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      'float fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.4);diffuseColor.a=mix(.06,.52,fr);outgoingLight+=vec3(.88,.92,.96)*fr*.18;\n#include <opaque_fragment>'
    );
  };

  const trackDisposables: Array<{ dispose: () => void }> = [
    peiTex,
    ceramicWhite,
    darkAnodized,
    polishedSteel,
    brassMat,
    filamentGold,
    peiMat,
    partPrintedMat,
    nozzleTipEmissive,
    fresnelGlass,
  ];
  const regGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    trackDisposables.push(g);
    return g;
  };
  const shadowed = (m: THREE.Mesh) => {
    m.castShadow = !isSoftwareGl;
    m.receiveShadow = !isSoftwareGl;
    return m;
  };

  // Root printer group (grounded at Y=0)
  const printerRoot = new THREE.Group();
  scene.add(printerRoot);

  // 1. Base Chassis & Feet
  const baseGroup = new THREE.Group();
  printerRoot.add(baseGroup);
  {
    const plinth = shadowed(
      new THREE.Mesh(regGeo(new THREE.BoxGeometry(2.68, 0.24, 2.48)), ceramicWhite)
    );
    plinth.position.y = 0.19;
    baseGroup.add(plinth);

    const trim = shadowed(
      new THREE.Mesh(regGeo(new THREE.BoxGeometry(2.72, 0.055, 2.52)), darkAnodized)
    );
    trim.position.y = 0.32;
    baseGroup.add(trim);

    // Minimal brass accent bar on front face
    const accentBar = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.74, 0.022, 0.02)),
      brassMat
    );
    accentBar.position.set(0, 0.19, 1.25);
    baseGroup.add(accentBar);

    const footGeo = regGeo(new THREE.CylinderGeometry(0.13, 0.15, 0.075, 24));
    for (const sx of [-1.06, 1.06]) {
      for (const sz of [-0.96, 0.96]) {
        const f = shadowed(new THREE.Mesh(footGeo, darkAnodized));
        f.position.set(sx, 0.0375, sz);
        baseGroup.add(f);
      }
    }
  }

  // 2. Sculpted Uprights, Z-Rails, Top Arch & Instanced Bolts
  {
    const pillarShape = new THREE.Shape();
    pillarShape.moveTo(-0.17, 0);
    pillarShape.lineTo(0.17, 0);
    pillarShape.lineTo(0.13, 2.22);
    pillarShape.lineTo(-0.13, 2.22);
    pillarShape.closePath();

    const pillarGeo = regGeo(
      new THREE.ExtrudeGeometry(pillarShape, {
        depth: 0.36,
        bevelEnabled: true,
        bevelThickness: 0.024,
        bevelSize: 0.02,
        bevelSegments: 3,
      })
    );
    pillarGeo.translate(0, 0, -0.18);

    const lp = shadowed(new THREE.Mesh(pillarGeo, ceramicWhite));
    lp.position.set(-1.16, 0.34, -0.1);
    const rp = shadowed(new THREE.Mesh(pillarGeo, ceramicWhite));
    rp.position.set(1.16, 0.34, -0.1);
    printerRoot.add(lp, rp);

    const rodGeo = regGeo(new THREE.CylinderGeometry(0.022, 0.022, 2.08, 16));
    const screwGeo = regGeo(new THREE.CylinderGeometry(0.026, 0.026, 2.06, 12));
    for (const xPos of [-0.94, 0.94]) {
      const rod = shadowed(new THREE.Mesh(rodGeo, polishedSteel));
      rod.position.set(xPos, 1.4, -0.18);
      const screw = shadowed(new THREE.Mesh(screwGeo, brassMat));
      screw.position.set(xPos, 1.4, -0.02);
      printerRoot.add(rod, screw);
    }

    const beam = shadowed(
      new THREE.Mesh(regGeo(new THREE.BoxGeometry(2.7, 0.2, 0.4)), ceramicWhite)
    );
    beam.position.set(0, 2.62, -0.1);
    const accentStrip = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(2.36, 0.026, 0.41)),
      darkAnodized
    );
    accentStrip.position.set(0, 2.62, -0.1);
    printerRoot.add(beam, accentStrip);

    // 24 Instanced socket bolts
    const screwCapGeo = regGeo(new THREE.CylinderGeometry(0.024, 0.024, 0.022, 10));
    screwCapGeo.rotateX(Math.PI / 2);
    const screwsInst = new THREE.InstancedMesh(screwCapGeo, darkAnodized, 24);
    let idx = 0;
    for (const sx of [-1.16, 1.16]) {
      for (let i = 0; i < 6; i++) {
        _v1.set(sx + (sx < 0 ? -0.055 : 0.055), 0.54 + i * 0.35, 0.11);
        _mat4.compose(_v1, _quat.identity(), _scale.set(1, 1, 1));
        screwsInst.setMatrixAt(idx++, _mat4);

        _v1.set(sx + (sx < 0 ? 0.055 : -0.055), 0.54 + i * 0.35, 0.11);
        _mat4.compose(_v1, _quat.identity(), _scale.set(1, 1, 1));
        screwsInst.setMatrixAt(idx++, _mat4);
      }
    }
    screwsInst.instanceMatrix.needsUpdate = true;
    screwsInst.computeBoundingSphere();
    printerRoot.add(screwsInst);
  }

  // 3. Top Filament Spool & Curved PTFE Feed Tubes
  const spoolWheel = new THREE.Group();
  {
    const arm = shadowed(
      new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.13, 0.4, 0.15)), darkAnodized)
    );
    arm.position.set(-0.66, 2.9, -0.18);
    printerRoot.add(arm);

    spoolWheel.position.set(-0.66, 3.1, -0.04);
    const flangeGeo = regGeo(new THREE.CylinderGeometry(0.39, 0.39, 0.028, 32));
    flangeGeo.rotateX(Math.PI / 2);
    const f1 = shadowed(new THREE.Mesh(flangeGeo, darkAnodized));
    f1.position.z = -0.105;
    const f2 = shadowed(new THREE.Mesh(flangeGeo, darkAnodized));
    f2.position.z = 0.105;

    const filamentCore = shadowed(
      new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.32, 0.32, 0.18, 32).rotateX(Math.PI / 2)),
        filamentGold
      )
    );
    const coilRings: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 6; i++) {
      coilRings.push(
        new THREE.TorusGeometry(0.328, 0.013, 8, 36).translate(0, 0, -0.07 + i * 0.028)
      );
    }
    const coilsMesh = new THREE.Mesh(regGeo(mergeList(coilRings)), brassMat);
    spoolWheel.add(f1, f2, filamentCore, coilsMesh);
    printerRoot.add(spoolWheel);

    const curveA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.66, 2.82, 0.04),
      new THREE.Vector3(-0.58, 3.18, 0.24),
      new THREE.Vector3(-0.16, 3.08, 0.3),
      new THREE.Vector3(0, 2.45, 0.16),
    ]);
    const tubeA = shadowed(
      new THREE.Mesh(regGeo(new THREE.TubeGeometry(curveA, 32, 0.025, 10, false)), darkAnodized)
    );
    const curveB = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.9, 2.62, -0.08),
      new THREE.Vector3(0.66, 3.06, 0.06),
      new THREE.Vector3(0.2, 3.0, 0.18),
      new THREE.Vector3(0.08, 2.44, 0.12),
    ]);
    const tubeB = shadowed(
      new THREE.Mesh(regGeo(new THREE.TubeGeometry(curveB, 32, 0.02, 10, false)), polishedSteel)
    );
    printerRoot.add(tubeA, tubeB);
  }

  // 4. Clean Architectural Side Glass Panels (open front view onto print area)
  {
    const sidePaneGeo = regGeo(new THREE.BoxGeometry(0.02, 2.02, 1.85));
    const leftGlass = new THREE.Mesh(sidePaneGeo, fresnelGlass);
    leftGlass.position.set(-1.14, 1.42, 0.02);
    leftGlass.renderOrder = 5;

    const rightGlass = new THREE.Mesh(sidePaneGeo, fresnelGlass);
    rightGlass.position.set(1.14, 1.42, 0.02);
    rightGlass.renderOrder = 5;

    printerRoot.add(leftGlass, rightGlass);
  }

  // 5. X-Gantry & Precision Printhead Assembly
  const gantryGroup = new THREE.Group();
  printerRoot.add(gantryGroup);
  {
    const railGeo = regGeo(
      new THREE.CylinderGeometry(0.02, 0.02, 1.98, 16).rotateZ(Math.PI / 2)
    );
    const xRail1 = shadowed(new THREE.Mesh(railGeo, polishedSteel));
    xRail1.position.set(0, 0.085, 0.04);
    const xRail2 = shadowed(new THREE.Mesh(railGeo, polishedSteel));
    xRail2.position.set(0, -0.085, 0.04);
    const xBelt = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(1.94, 0.022, 0.045)),
      darkAnodized
    );
    xBelt.position.set(0, 0, -0.02);
    gantryGroup.add(xRail1, xRail2, xBelt);
  }

  const extruderGroup = new THREE.Group();
  gantryGroup.add(extruderGroup);
  const exGear = new THREE.Group();
  {
    const carriage = shadowed(
      new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.34, 0.32, 0.22)), darkAnodized)
    );
    extruderGroup.add(carriage);

    const shroud = shadowed(
      new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.35, 0.33, 0.12)), ceramicWhite)
    );
    shroud.position.set(0, -0.03, 0.16);
    const fanRing = new THREE.Mesh(
      regGeo(new THREE.TorusGeometry(0.1, 0.016, 10, 28)),
      brassMat
    );
    fanRing.position.set(0, -0.03, 0.225);
    const fanHub = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.04, 0.04, 0.018, 16).rotateX(Math.PI / 2)),
      darkAnodized
    );
    fanHub.position.set(0, -0.03, 0.22);
    extruderGroup.add(shroud, fanRing, fanHub);

    // 18-Tooth Brass Extruder Gear
    const gearGeo = regGeo(
      new THREE.ExtrudeGeometry(gearShape(0.095, 0.125, 0.032, 18), {
        depth: 0.036,
        bevelEnabled: true,
        bevelThickness: 0.005,
        bevelSize: 0.004,
        bevelSegments: 2,
      })
    );
    gearGeo.translate(0, 0, -0.018);
    exGear.position.set(0.11, 0.11, 0.14);
    exGear.add(shadowed(new THREE.Mesh(gearGeo, brassMat)));
    extruderGroup.add(exGear);

    // Heatsink fins + Brass Hotend Nozzle
    const finGeos: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 5; i++) {
      finGeos.push(
        new THREE.BoxGeometry(0.16, 0.014, 0.16).translate(0, -0.17 - i * 0.03, 0.06)
      );
    }
    const fins = shadowed(new THREE.Mesh(regGeo(mergeList(finGeos)), polishedSteel));
    const heaterBlock = shadowed(
      new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.13, 0.07, 0.13)), darkAnodized)
    );
    heaterBlock.position.set(0, -0.35, 0.06);

    const nozzlePts = [
      new THREE.Vector2(0.002, -0.14),
      new THREE.Vector2(0.012, -0.11),
      new THREE.Vector2(0.044, -0.065),
      new THREE.Vector2(0.05, -0.03),
      new THREE.Vector2(0.038, 0.01),
      new THREE.Vector2(0.002, 0.01),
    ];
    const nozzleMesh = shadowed(
      new THREE.Mesh(regGeo(new THREE.LatheGeometry(nozzlePts, 24)), nozzleTipEmissive)
    );
    nozzleMesh.position.set(0, -0.39, 0.06);
    extruderGroup.add(fins, heaterBlock, nozzleMesh);
  }

  // 6. Heated PEI Print Bed & Progressive Layer-Printed Part
  const bedAssembly = new THREE.Group();
  bedAssembly.position.set(0, 0.56, 0.04);
  printerRoot.add(bedAssembly);

  const LAYER_COUNT = 28;
  let partLayersInst: THREE.InstancedMesh;
  let handleBridgeMesh: THREE.Mesh;
  {
    const subFrame = shadowed(
      new THREE.Mesh(regGeo(new THREE.BoxGeometry(1.7, 0.04, 1.7)), darkAnodized)
    );
    bedAssembly.add(subFrame);

    const knobGeo = regGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.03, 20));
    for (const kx of [-0.7, 0.7]) {
      for (const kz of [-0.7, 0.7]) {
        const k = shadowed(new THREE.Mesh(knobGeo, brassMat));
        k.position.set(kx, -0.055, kz);
        bedAssembly.add(k);
      }
    }

    const peiPlate = shadowed(
      new THREE.Mesh(regGeo(new THREE.BoxGeometry(1.78, 0.035, 1.78)), peiMat)
    );
    peiPlate.position.y = 0.07;
    bedAssembly.add(peiPlate);

    // Ergonomic precision bracket/handle being printed layer by layer
    const bracketShape = new THREE.Shape();
    bracketShape.moveTo(-0.38, -0.13);
    bracketShape.lineTo(0.38, -0.13);
    bracketShape.lineTo(0.46, 0);
    bracketShape.lineTo(0.38, 0.13);
    bracketShape.lineTo(-0.38, 0.13);
    bracketShape.lineTo(-0.46, 0);
    bracketShape.closePath();

    const holeL = new THREE.Path();
    holeL.absarc(-0.27, 0, 0.048, 0, Math.PI * 2, true);
    const holeR = new THREE.Path();
    holeR.absarc(0.27, 0, 0.048, 0, Math.PI * 2, true);
    bracketShape.holes.push(holeL, holeR);

    const sliceGeo = regGeo(
      new THREE.ExtrudeGeometry(bracketShape, {
        depth: 0.015,
        bevelEnabled: false,
      })
    );
    sliceGeo.rotateX(-Math.PI / 2);

    partLayersInst = new THREE.InstancedMesh(sliceGeo, partPrintedMat, LAYER_COUNT);
    partLayersInst.castShadow = !isSoftwareGl;
    partLayersInst.receiveShadow = !isSoftwareGl;
    partLayersInst.frustumCulled = false;
    partLayersInst.position.set(0, 0.09, 0);
    bedAssembly.add(partLayersInst);

    // Top handle arch (appears cleanly as upper layers complete)
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.26, 0.24, 0),
      new THREE.Vector3(-0.15, 0.45, 0),
      new THREE.Vector3(0, 0.49, 0),
      new THREE.Vector3(0.15, 0.45, 0),
      new THREE.Vector3(0.26, 0.24, 0),
    ]);
    handleBridgeMesh = shadowed(
      new THREE.Mesh(
        regGeo(new THREE.TubeGeometry(archCurve, 28, 0.068, 14, false)),
        partPrintedMat
      )
    );
    handleBridgeMesh.position.set(0, 0.09, 0);
    bedAssembly.add(handleBridgeMesh);
  }

  // 7. Subtle Radial Contact Shadow Floor
  const shadowTex = createContactShadowTexture();
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.9,
  });
  trackDisposables.push(shadowTex, shadowMat);
  const shadowFloor = new THREE.Mesh(
    regGeo(new THREE.PlaneGeometry(5.2, 5.2).rotateX(-Math.PI / 2)),
    shadowMat
  );
  shadowFloor.position.y = 0.004;
  scene.add(shadowFloor);

  // 8. Fine Golden Micro-Sparks / Thermal Air Motes near Nozzle (36 InstancedMesh)
  const PARTICLE_COUNT = 36;
  const particleMat = new THREE.MeshBasicMaterial({
    color: 0xffcc09,
    transparent: true,
    opacity: 0.65,
  });
  trackDisposables.push(particleMat);
  const particles = new THREE.InstancedMesh(
    regGeo(new THREE.SphereGeometry(1, 8, 6)),
    particleMat,
    PARTICLE_COUNT
  );
  particles.frustumCulled = false;
  scene.add(particles);

  // Orbit State (Exponentially Damped)
  const BASE_AZ = 0.48;
  const BASE_EL = 0.32;
  let orbitAz = 0;
  let orbitEl = 0;
  let orbitAzSmoothed = 0;
  let orbitElSmoothed = 0;
  let drag: [number, number] | null = null;
  let userHasOrbited = false;

  let viewW = 1;
  let viewH = 1;

  const updateSize = () => {
    const rect = container.getBoundingClientRect();
    viewW = Math.max(1, Math.floor(rect.width));
    viewH = Math.max(1, Math.floor(rect.height));
    renderer.setSize(viewW, viewH, false);
    camera.aspect = viewW / viewH;
    camera.updateProjectionMatrix();
  };
  updateSize();
  const resizeObserver = new ResizeObserver(updateSize);
  resizeObserver.observe(container);

  const onPointerDown = (e: PointerEvent) => {
    drag = [e.clientX, e.clientY];
    canvas.style.cursor = 'grabbing';
    canvas.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!drag) return;
    orbitAz -= (e.clientX - drag[0]) * 0.0065;
    orbitEl = clamp(orbitEl + (e.clientY - drag[1]) * 0.0045, -0.25, 0.72);
    drag = [e.clientX, e.clientY];
    if (!userHasOrbited) {
      userHasOrbited = true;
      onUserOrbitChange?.(true);
    }
  };
  const onPointerUp = () => {
    drag = null;
    canvas.style.cursor = 'grab';
  };
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);

  const onContextLost = (e: Event) => {
    e.preventDefault();
    onContextLossChange?.(true);
  };
  const onContextRestored = () => {
    onContextLossChange?.(false);
  };
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);

  const PRINT_CYCLE = 12; // 12s smooth progressive printing cycle

  // World units that must stay visible. The printer is ~3.5 tall; the rest is
  // room for the camera tilt (up to ~0.7 rad when dragged) and perspective.
  const FIT_HEIGHT = 4.8;
const FIT_WIDTH = 3.8;

  const animateScene = (elapsed: number, dt: number) => {
    // Smooth figure-8 / perimeter extrusion path over the part
    const cyclePos = (elapsed % PRINT_CYCLE) / PRINT_CYCLE;
    const printProgress = cyclePos < 0.88 ? cyclePos / 0.88 : 1 - (cyclePos - 0.88) / 0.12;
    const activeLayers = Math.max(4, Math.round(printProgress * LAYER_COUNT));

    // Nozzle glides along the part perimeter & rises smoothly with the active layer
    const pathPhase = elapsed * 2.4;
    const nozzleX = Math.sin(pathPhase) * 0.34;
    const nozzleZ = Math.sin(pathPhase * 2) * 0.08;
    const topLayerY = 0.65 + activeLayers * 0.014;

    // Extruder tip sits at gantryY - 0.53 -> gantryY tracks nozzle cleanly
    gantryGroup.position.set(0, topLayerY + 0.53, 0);
    extruderGroup.position.set(nozzleX, 0, 0);
    bedAssembly.position.z = 0.04 - nozzleZ;

    // Spin extruder gear & filament spool smoothly
    exGear.rotation.z = -elapsed * 2.8;
    spoolWheel.rotation.z = -elapsed * 0.55;

    // Position nozzle warm glow right at hotend tip
    nozzleGlow.position.set(nozzleX, topLayerY + 0.04, 0.06);

    // Update progressive printed layer instances
    for (let i = 0; i < LAYER_COUNT; i++) {
      const visible = i < activeLayers;
      const taper = 1 - (i / LAYER_COUNT) * 0.08;
      _v1.set(0, i * 0.014, 0);
      _scale.set(visible ? taper : 0, visible ? 1 : 0, visible ? taper : 0);
      _mat4.compose(_v1, _quat.identity(), _scale);
      partLayersInst.setMatrixAt(i, _mat4);
    }
    partLayersInst.instanceMatrix.needsUpdate = true;

    // Top bridge scales cleanly in upper 40% of print cycle
    const bridgeScale = clamp((printProgress - 0.58) / 0.42);
    handleBridgeMesh.visible = bridgeScale > 0.02;
    handleBridgeMesh.scale.set(1, bridgeScale, 1);

    // Fine thermal motes rising subtly from nozzle tip
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const h1 = hash(i + 17);
      const h2 = hash(i * 3 + 5);
      const life = (elapsed * (0.45 + h1 * 0.35) + h2) % 1;
      const size = (1 - life) * (0.006 + h1 * 0.01);
      const angle = i * 2.1 + elapsed * 0.8;
      const rad = life * (0.12 + h2 * 0.22);
      _v1.set(
        nozzleX + Math.cos(angle) * rad,
        topLayerY + 0.02 + life * 0.24,
        0.06 + Math.sin(angle) * rad
      );
      _mat4.compose(_v1, _quat.identity(), _scale.setScalar(Math.max(size, 0.0001)));
      particles.setMatrixAt(i, _mat4);
    }
    particles.instanceMatrix.needsUpdate = true;

    // Smooth camera damping + subtle ambient float
    const damp = 1 - Math.exp(-7 * dt);
    orbitAzSmoothed += (orbitAz - orbitAzSmoothed) * damp;
    orbitElSmoothed += (orbitEl - orbitElSmoothed) * damp;

    const gentleFloat = Math.sin(elapsed * 0.28) * 0.09;
    const az = BASE_AZ + gentleFloat + orbitAzSmoothed;
    const el = clamp(BASE_EL + orbitElSmoothed, 0.06, 0.95);
    // Fit the whole printer (feet to spool, plus tilt and the gentle float) into
    // the frame: pick the distance from whichever of height / width is tighter.
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dist = Math.max(
      FIT_HEIGHT / (2 * tanHalfFov),
      FIT_WIDTH / (2 * tanHalfFov * camera.aspect)
    );
    const targetY = 1.75;

    camera.position.set(
      Math.sin(az) * Math.cos(el) * dist,
      targetY + Math.sin(el) * dist,
      Math.cos(az) * Math.cos(el) * dist
    );
    camera.lookAt(0, targetY, 0);
  };

  let frameId = 0;
  let disposed = false;
  let lastNow = performance.now();
  let elapsed = 2.4;

  function afterDraw(cb: () => void) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (state === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  }

  function tick() {
    if (disposed) return;
    const now = performance.now();
    const dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;
    elapsed += dt;

    animateScene(elapsed, dt);
    renderer.render(scene, camera);

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  }

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }
  animateScene(elapsed, 0.016);
  tick();

  return {
    resetOrbit: () => {
      orbitAz = 0;
      orbitEl = 0;
      userHasOrbited = false;
      onUserOrbitChange?.(false);
    },
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      envTarget.dispose();
      trackDisposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    },
  };
}
