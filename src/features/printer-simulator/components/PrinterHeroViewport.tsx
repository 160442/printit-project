import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { mountPrinterScene } from '../three/printerScene'
import type { PrinterSceneController } from '../types/simulator.types'

/** Interactive 3D printer: drag to orbit, with a reset button once moved. */
export function PrinterHeroViewport() {
  const { t } = useTranslation()
  const { viewport } = t.home.hero

  const mountRef = useRef<HTMLDivElement>(null)
  const controllerRef = useRef<PrinterSceneController | null>(null)
  const [hasOrbited, setHasOrbited] = useState(false)
  const [contextLost, setContextLost] = useState(false)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const controller = mountPrinterScene(container, setHasOrbited, setContextLost)
    controllerRef.current = controller

    return () => {
      controller.dispose()
      controllerRef.current = null
    }
  }, [])

  return (
    <div className="relative h-95 w-full overflow-hidden rounded-2xl border bg-linear-to-b from-card via-background to-muted select-none sm:h-115 lg:h-130">
      <div ref={mountRef} className="absolute inset-0" />

      {hasOrbited && (
        <button
          type="button"
          onClick={() => controllerRef.current?.resetOrbit()}
          aria-label={viewport.resetView}
          title={viewport.resetView}
          className="absolute start-4 bottom-4 inline-flex size-9 cursor-pointer items-center justify-center rounded-full border bg-card/95 text-highlight shadow-xs transition-colors hover:border-highlight"
        >
          <RotateCcw className="size-4" />
        </button>
      )}

      {contextLost && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/95 p-6 text-center">
          <p className="text-base font-bold">{viewport.recoverTitle}</p>
          <p className="mt-1 text-xs text-muted-foreground">{viewport.recoverHint}</p>
        </div>
      )}
    </div>
  )
}
