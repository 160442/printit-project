import type { LucideIcon } from 'lucide-react'
import { ImagePlus, Wrench } from 'lucide-react'
import { SERVICES_ROUTES } from '../routes'
import type { CustomRequestType } from '../types/custom-request.types'

/** Structure of an entry point; its texts live in the Services dictionary. */
export interface ServiceOption {
  /** Matches the backend `type` field of POST /custom-requests. */
  type: CustomRequestType
  /** Route the card links to. */
  path: string
  icon: LucideIcon
}

export const SERVICE_OPTIONS: readonly ServiceOption[] = [
  { type: 'FROM_IMAGE', path: SERVICES_ROUTES.fromImage, icon: ImagePlus },
  { type: 'BROKEN_PART', path: SERVICES_ROUTES.brokenPart, icon: Wrench },
]
