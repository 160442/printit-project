/** Shared limits for custom-request photo uploads, used by every upload screen. */
export const MAX_PHOTOS = 5
export const MAX_PHOTO_SIZE_MB = 5
export const MAX_PHOTO_SIZE_BYTES = MAX_PHOTO_SIZE_MB * 1024 * 1024
export const ACCEPTED_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const

const arabicCount = (count: number) =>
  count === 1 ? 'صورة واحدة' : count === 2 ? 'صورتان' : count <= 10 ? `${count} صور` : `${count} صورة`

export const PHOTO_LIMITS_HINT = `JPG أو PNG أو WEBP · حتى ${MAX_PHOTO_SIZE_MB} ميجابايت · ${arabicCount(MAX_PHOTOS)} كحد أقصى`
