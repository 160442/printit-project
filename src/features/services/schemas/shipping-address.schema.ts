import { z } from "zod";

export const shippingAddressSchema = z
  .object({
    recipientName: z.string().trim().min(2).max(120),
    phone: z.string().trim().min(7).max(20),
    city: z.string().trim().min(2).max(100),
    details: z.string().trim().min(5).max(500),
    latitude: z.number().min(-90).max(90).optional(),
    longitude: z.number().min(-180).max(180).optional(),
  })
  .strict()
  .refine(
    (address) =>
      (address.latitude === undefined) ===
      (address.longitude === undefined),
    {
      message: "Latitude and longitude must be provided together",
      path: ["latitude"],
    },
  );

export type ShippingAddressFormValues = z.infer<
  typeof shippingAddressSchema
>;