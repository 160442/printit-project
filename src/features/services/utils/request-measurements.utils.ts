import type { FlowMeasurements } from "../types/custom-request-flow.types";

export type MeasurementUnit = "mm" | "cm";

export type MeasurementFieldKey =
  | "length"
  | "width"
  | "height"
  | "mountingDistance";

/**
 * Draft held by the request flow. Values are the text the user typed, in the
 * currently selected unit, so partial input ("12.") and invalid input survive
 * navigation between stages. Millimeters are only derived on demand.
 */
export interface RequestMeasurementsDraft {
  unit: MeasurementUnit;
  length: string;
  width: string;
  height: string;
  mountingDistance: string;
  needsMeasurementHelp: boolean;
}

export type RequestMeasurementsErrors = Partial<
  Record<MeasurementFieldKey, string>
>;

export const INITIAL_MEASUREMENTS_DRAFT: RequestMeasurementsDraft = {
  unit: "mm",
  length: "",
  width: "",
  height: "",
  mountingDistance: "",
  needsMeasurementHelp: false,
};

/** Matches the backend `measurementsSchema` upper bound. */
export const MAX_MEASUREMENT_MM = 2000;

const MM_PER_CM = 10;
const DISPLAY_PRECISION = 1e4;
const ARABIC_INDIC_ZERO = 0x0660;
const EXTENDED_ARABIC_INDIC_ZERO = 0x06f0;

/** Accepts Arabic-Indic digits and the Arabic decimal separator. */
export function normalizeNumericText(text: string): string {
  return text
    .trim()
    .replace(/[\u0660-\u0669]/g, (d) =>
      String(d.charCodeAt(0) - ARABIC_INDIC_ZERO),
    )
    .replace(/[\u06f0-\u06f9]/g, (d) =>
      String(d.charCodeAt(0) - EXTENDED_ARABIC_INDIC_ZERO),
    )
    .replace(/[\u066b,\u060c]/g, ".");
}

/** Returns a finite number, `null` for empty text, `NaN` for invalid text. */
export function parseMeasurementText(text: string): number | null {
  const normalized = normalizeNumericText(text);
  if (normalized === "") return null;
  if (!/^-?\d*\.?\d+$|^-?\d+\.$/.test(normalized)) return Number.NaN;
  return Number(normalized);
}

function roundForDisplay(value: number): number {
  return Math.round(value * DISPLAY_PRECISION) / DISPLAY_PRECISION;
}

export function toMillimeters(value: number, unit: MeasurementUnit): number {
  return roundForDisplay(unit === "cm" ? value * MM_PER_CM : value);
}

export function fromMillimeters(mm: number, unit: MeasurementUnit): number {
  return roundForDisplay(unit === "cm" ? mm / MM_PER_CM : mm);
}

/**
 * Re-expresses one typed value in another unit while keeping the physical
 * measurement. Empty or invalid text is returned untouched so nothing the
 * user typed is lost.
 */
export function convertMeasurementText(
  text: string,
  from: MeasurementUnit,
  to: MeasurementUnit,
): string {
  if (from === to) return text;
  const parsed = parseMeasurementText(text);
  if (parsed === null || Number.isNaN(parsed)) return text;
  return String(fromMillimeters(toMillimeters(parsed, from), to));
}

export function convertMeasurementsDraftUnit(
  draft: RequestMeasurementsDraft,
  to: MeasurementUnit,
): RequestMeasurementsDraft {
  if (draft.unit === to) return draft;
  const convert = (text: string) => convertMeasurementText(text, draft.unit, to);
  return {
    ...draft,
    unit: to,
    length: convert(draft.length),
    width: convert(draft.width),
    height: convert(draft.height),
    mountingDistance: convert(draft.mountingDistance),
  };
}

const REQUIRED_KEYS = ["length", "width", "height"] as const;
const ALL_KEYS = [...REQUIRED_KEYS, "mountingDistance"] as const;

function validateField(
  key: MeasurementFieldKey,
  draft: RequestMeasurementsDraft,
): string | undefined {
  const parsed = parseMeasurementText(draft[key]);

  if (parsed === null) {
    const required = key !== "mountingDistance";
    return required && !draft.needsMeasurementHelp
      ? "أدخل القياس، أو اطلب مساعدة الفريق."
      : undefined;
  }
  if (Number.isNaN(parsed)) return "أدخل رقمًا صحيحًا.";
  if (parsed <= 0) return "يجب أن يكون القياس أكبر من صفر.";
  if (toMillimeters(parsed, draft.unit) > MAX_MEASUREMENT_MM) {
    return draft.unit === "cm"
      ? "القياس يجب ألا يتجاوز 200 سم."
      : "القياس يجب ألا يتجاوز 2000 مم.";
  }
  return undefined;
}

export function validateMeasurementsDraft(
  draft: RequestMeasurementsDraft,
): RequestMeasurementsErrors {
  const errors: RequestMeasurementsErrors = {};
  for (const key of ALL_KEYS) {
    const message = validateField(key, draft);
    if (message) errors[key] = message;
  }
  return errors;
}

/** Valid values only, always in millimeters (the backend contract). */
export function draftToFlowMeasurements(
  draft: RequestMeasurementsDraft,
): FlowMeasurements {
  const toMm = (text: string): number | undefined => {
    const parsed = parseMeasurementText(text);
    if (parsed === null || Number.isNaN(parsed) || parsed <= 0) return undefined;
    return toMillimeters(parsed, draft.unit);
  };

  return {
    lengthMm: toMm(draft.length),
    widthMm: toMm(draft.width),
    heightMm: toMm(draft.height),
    mountingPointsDistanceMm: toMm(draft.mountingDistance),
  };
}
