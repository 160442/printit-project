import { ar, type Dictionary } from './ar'
import { en } from './en'
import type { Language } from '@/shared/types/common.types'

export const dictionaries: Record<Language, Dictionary> = { ar, en }
