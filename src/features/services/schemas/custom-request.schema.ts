import type { RequestAttachment } from "../types/custom-request.types";
import { z } from "zod";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];

// Measurements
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

// Image validation
export const photoSchema = z
  .file()
  .mime(allowedImageTypes)
  .max(MAX_FILE_SIZE, "Maximum image size is 10 MB");

// Create custom request
export const createCustomRequestSchema = z.object({
  type: z.enum(["BROKEN_PART", "FROM_IMAGE"]),
  title: z.string().trim().min(3).max(180),
  description: z.string().trim().min(15).max(5000),
  quantity: z.number().int().min(1).max(100),
  measurements: measurementsSchema.optional(),
  photos: z.array(photoSchema).min(1).max(5),
  sourceRequestId: z.uuid().optional(),
});

// Resubmit custom request
export const resubmitCustomRequestSchema = z.object({
  status: z.literal("SUBMITTED"),
  title: z.string().trim().min(3).max(180).optional(),
  description: z.string().trim().min(15).max(5000).optional(),
  quantity: z.number().int().min(1).max(100).optional(),
  measurements: measurementsSchema.optional(),
  photos: z.array(photoSchema).max(5).optional(),
  removeAttachmentIds: z
    .array(z.uuid())
    .max(5)
    .refine(
      (ids) => new Set(ids).size === ids.length,
      "Duplicate attachment IDs are not allowed",
    )
    .optional(),
});

export function createResubmitCustomRequestSchema(
  currentAttachments: RequestAttachment[],
) {
  const currentAttachmentIds = new Set(
    currentAttachments.map((attachment) => attachment.id),
  );

  return resubmitCustomRequestSchema.superRefine((data, ctx) => {
    const removeIds = data.removeAttachmentIds ?? [];

    // Ensure removed attachments belong to the current request
    removeIds.forEach((id, index) => {
      if (!currentAttachmentIds.has(id)) {
        ctx.addIssue({
          code: "custom",
          path: ["removeAttachmentIds", index],
          message: "Attachment does not belong to this request",
        });
      }
    });

    const validRemovedCount = new Set(
      removeIds.filter((id) => currentAttachmentIds.has(id)),
    ).size;

    const finalAttachmentCount =
      currentAttachments.length -
      validRemovedCount +
      (data.photos?.length ?? 0);

    if (finalAttachmentCount < 1 || finalAttachmentCount > 5) {
      ctx.addIssue({
        code: "custom",
        path: ["photos"],
        message: "The request must have between 1 and 5 attachments",
      });
    }
  });
}

// Inferred types
export type CreateCustomRequestFormValues = z.infer<
  typeof createCustomRequestSchema
>;

export type ResubmitCustomRequestFormValues = z.infer<
  typeof resubmitCustomRequestSchema
>;
