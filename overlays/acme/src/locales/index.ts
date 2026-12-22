import { en } from '@/locales/en'
import { es } from '@/locales/es'
import type { Messages } from '@/locales/types'

export const messages: Record<string, Messages> = { en, es }
export const languageNames: Record<string, string> = { en: 'English', es: 'Español' }
export const defaultLocale = 'en'
