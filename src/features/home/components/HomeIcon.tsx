import {
  Camera,
  Crown,
  Gift,
  Lightbulb,
  Printer,
  Ruler,
  Truck,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import type { HomeIconName } from '../types/home.types'

const ICONS: Record<HomeIconName, LucideIcon> = {
  camera: Camera,
  ruler: Ruler,
  printer: Printer,
  truck: Truck,
  wrench: Wrench,
  lightbulb: Lightbulb,
  gift: Gift,
  crown: Crown,
}

export function HomeIcon({ name, className }: { name: HomeIconName; className?: string }) {
  const Icon = ICONS[name]
  return <Icon className={className} aria-hidden="true" />
}
