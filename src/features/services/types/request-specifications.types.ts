/** Material choices of the Material & Color stage (Figma screen 04). */
export type RequestMaterial = 'HARD' | 'FLEXIBLE' | 'HEAT_RESISTANT'

/** Colour choices of the Material & Color stage (Figma screen 04). */
export type RequestColor = 'PURPLE' | 'YELLOW' | 'WHITE'

/**
 * The slice of the request draft owned by the Material & Color stage.
 * Material and colour are independent single selections.
 */
export interface RequestSpecificationsValues {
  material: RequestMaterial
  color: RequestColor
}
