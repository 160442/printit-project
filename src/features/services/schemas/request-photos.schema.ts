import { z } from 'zod'

/**
 * Rules of the request photos, mirroring the backend (`request-photo.ts`):
 * 1–5 photos per request, JPEG / PNG / WebP, non-empty, at most 10 MiB each.
 * The backend additionally checks the file signature and decoded pixel count;
 * those cannot be verified reliably in the browser and stay server-side.
 */
export const REQUEST_PHOTO_RULES = {
  maxFileSizeMb: 10,
  maxFileSizeBytes: 10 * 1024 * 1024,
  minPhotos: 1,
  maxPhotos: 5,
  acceptedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
  acceptAttribute: 'image/jpeg,image/png,image/webp',
} as const

export type PhotoRejection = 'type' | 'size' | 'empty'

/** Application-level check; the input's `accept` attribute is not enough. */
export function validateRequestPhoto(file: File): PhotoRejection | null {
  const accepted: readonly string[] = REQUEST_PHOTO_RULES.acceptedMimeTypes
  if (!accepted.includes(file.type)) return 'type'
  if (file.size === 0) return 'empty'
  if (file.size > REQUEST_PHOTO_RULES.maxFileSizeBytes) return 'size'
  return null
}

/** Validation schema of the photos step (messages in Arabic). */
export const requestPhotosSchema = z.object({
  images: z
    .array(
      z
        .custom<File>((value) => value instanceof File)
        .refine((file) => validateRequestPhoto(file) === null, {
          error: `الصورة غير صالحة. المسموح JPG أو PNG أو WebP حتى ${REQUEST_PHOTO_RULES.maxFileSizeMb} ميغابايت.`,
        }),
    )
    .min(REQUEST_PHOTO_RULES.minPhotos, 'أضف صورة واحدة على الأقل للمتابعة.')
    .max(REQUEST_PHOTO_RULES.maxPhotos, 'عدد الصور يتجاوز الحد المسموح.'),
})
