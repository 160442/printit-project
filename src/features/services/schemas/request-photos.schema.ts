import { z } from 'zod'

/**
 * Rules of the request photos. The backend accepts 1–5 photos per request
 * (10 MiB each), so front + installation + additional must stay within 5.
 */
export const REQUEST_PHOTO_RULES = {
  maxFileSizeBytes: 10 * 1024 * 1024,
  maxFileSizeMb: 10,
  acceptedMimeTypes: ['image/jpeg', 'image/png'],
  acceptAttribute: 'image/jpeg,image/png',
  maxTotalPhotos: 5,
  maxAdditionalPhotos: 3,
} as const

export type PhotoRejection = 'type' | 'size'

/** Application-level check; the input's `accept` attribute is not enough. */
export function validateRequestPhoto(file: File): PhotoRejection | null {
  const accepted: readonly string[] = REQUEST_PHOTO_RULES.acceptedMimeTypes
  if (!accepted.includes(file.type)) return 'type'
  if (file.size > REQUEST_PHOTO_RULES.maxFileSizeBytes) return 'size'
  return null
}

export interface RequestPhotosMessages {
  partNameMin: string
  partNameMax: string
  manufacturerModelMax: string
  frontRequired: string
  installationRequired: string
  invalidImage: string
  additionalMax: string
}

/** Built from translated messages so errors follow the active language. */
export function createRequestPhotosSchema(messages: RequestPhotosMessages) {
  const requiredImage = (requiredMessage: string) =>
    z
      .custom<File | null>((value) => value === null || value instanceof File)
      .refine((file) => file !== null, { error: requiredMessage })
      .refine((file) => file === null || validateRequestPhoto(file) === null, {
        error: messages.invalidImage,
      })

  return z.object({
    partName: z
      .string()
      .trim()
      .min(3, messages.partNameMin)
      .max(180, messages.partNameMax),
    manufacturerModel: z
      .string()
      .trim()
      .max(120, messages.manufacturerModelMax)
      .optional(),
    frontImage: requiredImage(messages.frontRequired),
    installationImage: requiredImage(messages.installationRequired),
    additionalImages: z
      .array(
        z
          .custom<File>((value) => value instanceof File)
          .refine((file) => validateRequestPhoto(file) === null, {
            error: messages.invalidImage,
          }),
      )
      .max(REQUEST_PHOTO_RULES.maxAdditionalPhotos, messages.additionalMax),
  })
}
