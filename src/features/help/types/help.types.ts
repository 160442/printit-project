export const HELP_TOPICS = ['sizing', 'materials', 'order', 'delivery', 'other'] as const

export type HelpTopic = (typeof HELP_TOPICS)[number]

export interface HelpRequestPayload {
  topic: HelpTopic
  orderNumber?: string
  message: string
}

export interface HelpRequestReceipt {
  reference: string
}
