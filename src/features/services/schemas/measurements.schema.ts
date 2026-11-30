
import { z } from "zod";

export const measurementsSchema = z
  .object({
    lengthMm: z.number().positive().max(2000).optional(),
    widthMm: z.number().positive().max(2000).optional(),
    heightMm: z.number().positive().max(2000).optional(),
    thicknessMm: z.number().positive().max(2000).optional(),
    holeDiameterMm: z.number().positive().max(2000).optional(),
    notes: z.string().max(1000).optional(),
  })
  .strict();

export const flowMeasurementsSchema = measurementsSchema.extend({
  mountingPointsDistanceMm: z.number().positive().max(2000).optional(),
});
