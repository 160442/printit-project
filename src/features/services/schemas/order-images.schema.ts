import { z } from 'zod'

/** Rules of the images step (Figma 535:1431): up to 5 JPEG / PNG / WebP images, 10 MB each. */
export const ORDER_IMAGE_RULES = {
  maxFileSizeMb: 10,
  maxFileSizeBytes: 10 * 1024 * 1024,
  minImages: 1,
  maxImages: 5,
  acceptedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
  acceptAttribute: 'image/jpeg,image/png,image/webp',
} as const

export type ImageRejection = 'type' | 'size' | 'empty'

/** Application-level check; the input's `accept` attribute is not enough. */
export function validateOrderImage(file: File): ImageRejection | null {
  const accepted: readonly string[] = ORDER_IMAGE_RULES.acceptedMimeTypes
  if (!accepted.includes(file.type)) return 'type'
  if (file.size === 0) return 'empty'
  if (file.size > ORDER_IMAGE_RULES.maxFileSizeBytes) return 'size'
  return null
}

export const orderImagesSchema = z.object({
  images: z
    .array(
      z
        .custom<File>((value) => value instanceof File)
        .refine((file) => validateOrderImage(file) === null, {
          error: `الصورة غير صالحة. المسموح JPG أو PNG أو WebP حتى ${ORDER_IMAGE_RULES.maxFileSizeMb} ميغابايت.`,
        }),
    )
    .min(ORDER_IMAGE_RULES.minImages, 'أضف صورة واحدة على الأقل للمتابعة.')
    .max(ORDER_IMAGE_RULES.maxImages, 'عدد الصور يتجاوز الحد المسموح.'),
})
