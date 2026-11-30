import { z } from 'zod'
import type { Dictionary } from '@/shared/i18n/ar'
import { HELP_TOPICS } from '../types/help.types'

type ValidationMessages = Dictionary['help']['form']['validation']

export function createHelpRequestSchema(v: ValidationMessages) {
  return z.object({
    topic: z.enum(HELP_TOPICS, { error: v.topicRequired }),
    orderNumber: z.string().trim().optional(),
    message: z.string().trim().min(10, v.messageMin),
  })
}

export type HelpRequestValues = z.infer<ReturnType<typeof createHelpRequestSchema>>
