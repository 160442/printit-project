import type { PartKind } from '@/shop/shared/types'

export const PART_KINDS: Array<{ value: PartKind; label: string }> = [
  { value: 'home', label: 'البيت' },
  { value: 'workshop', label: 'الورشات' },
  { value: 'gifts', label: 'هدايا' },
  { value: 'spare', label: 'قطع بديلة' },
]

export type PartSort = 'recommended' | 'name'

export const PART_SORTS: Array<{ value: PartSort; label: string }> = [
  { value: 'recommended', label: 'الترتيب: المقترح' },
  { value: 'name', label: 'الترتيب: الاسم' },
]
