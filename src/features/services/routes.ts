/**
 * Services route paths, kept inside the feature so shared route files stay untouched.
 *
 * `/services` itself belongs to the site's own services page, so the showcase of this
 * feature lives under `/services/showcase`.
 */
export const SERVICES_ROUTES = {
  /** Services showcase. */
  root: '/services/showcase',
  /** Step 1 of the order flow: choose the order type. */
  newOrder: '/services/new',
  fromImage: '/services/from-image',
  brokenPart: '/services/broken-part',
} as const
