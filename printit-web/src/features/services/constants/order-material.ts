import flexibleArrow from '../assets/icon-material-flexible-arrow.svg'
import flexibleIcon from '../assets/icon-material-flexible.svg'
import heatResistantIcon from '../assets/icon-material-heat-resistant.svg'
import rigidIcon from '../assets/icon-material-rigid.svg'
import swatchGreen from '../assets/color-swatch-green.svg'
import swatchPurple from '../assets/color-swatch-purple.svg'
import swatchRed from '../assets/color-swatch-red.svg'
import swatchWhite from '../assets/color-swatch-white.svg'
import swatchYellow from '../assets/color-swatch-yellow.svg'
import type { OrderColor, OrderMaterial } from '../types/order-draft.types'

export const ORDER_MATERIAL_COPY = {
  materialHeading: 'شو بتحتاج قطعتك؟',
  colorHeading: 'اختر اللون',
  required: 'اختر المادة واللون للمتابعة.',
} as const

/** Right-to-left order, as in Figma. */
export const MATERIAL_OPTIONS: readonly {
  value: OrderMaterial
  label: string
  description: string
  icon: { src: string; width: number; height: number }
  /** Small arrow drawn next to the icon (flexible material only). */
  accessory?: string
}[] = [
  {
    value: 'HARD',
    label: 'قاسية',
    description: 'للنماذج والقطع الثابتة',
    icon: { src: rigidIcon, width: 40, height: 40 },
  },
  {
    value: 'FLEXIBLE',
    label: 'مرنة',
    description: 'للقطع التي تحتاج انثناء',
    icon: { src: flexibleIcon, width: 28, height: 40 },
    accessory: flexibleArrow,
  },
  {
    value: 'HEAT_RESISTANT',
    label: 'مقاومة للحرارة',
    description: 'للظروف الحرارية بعد التقييم',
    icon: { src: heatResistantIcon, width: 32, height: 40 },
  },
]

/** Right-to-left order, as in Figma. */
export const COLOR_OPTIONS: readonly { value: OrderColor; label: string; swatch: string }[] = [
  { value: 'YELLOW', label: 'اصفر', swatch: swatchYellow },
  { value: 'PURPLE', label: 'بنفسجي', swatch: swatchPurple },
  { value: 'WHITE', label: 'ابيض', swatch: swatchWhite },
  { value: 'RED', label: 'احمر', swatch: swatchRed },
  { value: 'GREEN', label: 'اخضر', swatch: swatchGreen },
]

export const MATERIAL_LABELS = Object.fromEntries(
  MATERIAL_OPTIONS.map((option) => [option.value, option.label]),
) as Record<OrderMaterial, string>

export const COLOR_LABELS = Object.fromEntries(
  COLOR_OPTIONS.map((option) => [option.value, option.label]),
) as Record<OrderColor, string>
