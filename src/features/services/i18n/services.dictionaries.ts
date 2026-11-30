import type { Language } from '@/shared/types/common.types'
import { servicesAr, type ServicesDictionary } from './services.ar'
import { servicesEn } from './services.en'

export const servicesDictionaries: Record<Language, ServicesDictionary> = {
  ar: servicesAr,
  en: servicesEn,
}
