/** Services route paths, kept inside the feature so shared route files stay untouched. */
export const SERVICES_ROUTES = {
  /** Services showcase. */
  root: '/services',
  /** Step 1 of the order flow: choose the order type. */
  newOrder: '/services/new',
  fromImage: '/services/from-image',
  brokenPart: '/services/broken-part',
} as const
