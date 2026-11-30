/**
 * Services route paths. Kept inside the feature (not in shared/lib/routes.ts)
 * so the Auth-owned routes file is untouched and branches merge cleanly.
 */
export const SERVICES_ROUTES = {
  root: '/services',
  fromImage: '/services/from-image',
  brokenPart: '/services/broken-part',
} as const
