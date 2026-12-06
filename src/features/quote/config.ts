/**
 * Photo limits of a custom request: one place for the text on screen, the client-side checks
 * and (by design) the backend contract.
 *
 * MAX_PHOTOS is the backend's limit (POST /custom-requests accepts 1–5 photos). The Figma frame
 * says 6; raise it here, and in the backend, together when the design is confirmed.
 * MAX_PHOTO_SIZE_MB follows the design (5 MB), which is stricter than the backend's 10 MiB.
 */
export const MAX_PHOTOS = 5
export const MAX_PHOTO_SIZE_MB = 5
export const MAX_PHOTO_SIZE_BYTES = MAX_PHOTO_SIZE_MB * 1024 * 1024
export const ACCEPTED_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const

const arabicCount = (count: number) => (count === 1 ? 'صورة واحدة' : count === 2 ? 'صورتان' : count <= 10 ? `${count} صور` : `${count} صورة`)

/** "JPG أو PNG أو WEBP · حتى 5 ميجابايت · 5 صور كحد أقصى" */
export const PHOTO_LIMITS_HINT = `JPG أو PNG أو WEBP · حتى ${MAX_PHOTO_SIZE_MB} ميجابايت · ${arabicCount(MAX_PHOTOS)} كحد أقصى`
