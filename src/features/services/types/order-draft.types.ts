export type OrderMaterial = 'HARD' | 'FLEXIBLE' | 'HEAT_RESISTANT'

export type OrderColor = 'GREEN' | 'RED' | 'WHITE' | 'PURPLE' | 'YELLOW'

/** Material and colour are required, independent single selections (empty until chosen). */
export interface OrderSpecifications {
  material: OrderMaterial | null
  color: OrderColor | null
}
