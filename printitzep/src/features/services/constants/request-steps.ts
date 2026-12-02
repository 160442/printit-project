/** Stages of the custom part request wizard (Figma screens 02–06). */
export const REQUEST_STEPS = [
  'photos',
  'measurements',
  'specifications',
  'review',
  'success',
] as const

export type RequestStepId = (typeof REQUEST_STEPS)[number]
