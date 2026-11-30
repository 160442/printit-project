
import { z } from "zod";
import { photoSchema } from "./photo.schema";
import { flowMeasurementsSchema } from "./measurements.schema";

const usageConditionSchema = z.enum([
  "FOOD_CONTACT",
  "WATER_HUMIDITY",
  "PRESSURE",
  "HEAT",
]);

const materialPreferenceSchema = z.enum([
  "NO_PREFERENCE",
  "PLA",
  "PETG",
  "ABS",
  "TPU",
  "RESIN",
  "OTHER",
]);

export const customRequestFlowSchema = z
  .object({
    type: z.enum(["BROKEN_PART", "FROM_IMAGE"]),

    title: z.string().trim().min(3).max(180),
    description: z.string().trim().min(15).max(5000),
    quantity: z.number().int().min(1).max(100),
    photos: z.array(photoSchema).min(1).max(5),

    deviceBrand: z.string().optional(),
    deviceModel: z.string().optional(),

    measurements: flowMeasurementsSchema,
    needsMeasurementHelp: z.boolean(),

    usageContext: z.string(),
    usageConditions: z.array(usageConditionSchema),

    materialPreference: materialPreferenceSchema,
    materialOther: z.string().optional(),
    colorPreference: z.string().optional(),

    sourceRequestId: z.uuid().optional(),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (
      data.materialPreference === "OTHER" &&
      !data.materialOther?.trim()
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["materialOther"],
        message: "Please specify the material",
      });
    }
  });

export type CustomRequestFlowFormValues = z.infer<
  typeof customRequestFlowSchema
>;
