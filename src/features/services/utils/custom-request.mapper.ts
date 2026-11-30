
import type { CreateCustomRequestInput } from "../types/custom-request.types";
import type { CustomRequestFlowFormValues } from "../schemas/custom-request-flow.schema";

function buildDescription(data: CustomRequestFlowFormValues): string {
  return [
    data.description,
    "",
    "Device Information:",
    `Brand: ${data.deviceBrand || "Not specified"}`,
    `Model: ${data.deviceModel || "Not specified"}`,
    "",
    "Usage Information:",
    `Context: ${data.usageContext || "Not specified"}`,
    `Conditions: ${data.usageConditions.join(", ") || "None"}`,
    "",
    "Material Preferences:",
    `Material: ${data.materialPreference}`,
    `Other Material: ${data.materialOther || "N/A"}`,
    `Color: ${data.colorPreference || "Not specified"}`,
  ].join("\n");
}

function buildMeasurementsNotes(
  data: CustomRequestFlowFormValues,
): string | undefined {
  const notes = [
    data.measurements.notes,
    data.measurements.mountingPointsDistanceMm !== undefined
      ? `Mounting points distance: ${data.measurements.mountingPointsDistanceMm} mm`
      : undefined,
    data.needsMeasurementHelp
      ? "Customer needs measurement assistance."
      : undefined,
  ].filter(Boolean);

  return notes.length ? notes.join("\n") : undefined;
}

export function mapCustomRequestFlowToInput(
  data: CustomRequestFlowFormValues,
): CreateCustomRequestInput {
 const measurements = {
  lengthMm: data.measurements.lengthMm,
  widthMm: data.measurements.widthMm,
  heightMm: data.measurements.heightMm,
  thicknessMm: data.measurements.thicknessMm,
  holeDiameterMm: data.measurements.holeDiameterMm,
};

  return {
    type: data.type,
    title: data.title,
    description: buildDescription(data),
    quantity: data.quantity,
    photos: data.photos,
    sourceRequestId: data.sourceRequestId,
    measurements: {
      ...measurements,
      notes: buildMeasurementsNotes(data),
    },
  };
}
