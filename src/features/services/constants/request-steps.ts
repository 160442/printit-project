/** The four stages of the custom part request wizard (Figma screens 02–05). */
export const REQUEST_STEPS = [
  'photos',
  'measurements',
  'specifications',
  'review',
] as const

export type RequestStepId = (typeof REQUEST_STEPS)[number]
