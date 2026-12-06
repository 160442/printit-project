/**
 * Services route paths.
 *
 * `/services` is the single services page (showcase). The custom-order wizard lives in the shop
 * under `/request/*`; the old `/services/*` order URLs redirect there (see app/router.tsx).
 */
export const SERVICES_ROUTES = {
  /** Services showcase. */
  root: '/services',
} as const
