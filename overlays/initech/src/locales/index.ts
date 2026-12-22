import { ar } from '@/locales/ar'
import { en } from '@/locales/en'
import type { Messages } from '@/locales/types'

export const messages: Record<string, Messages> = { en, ar }
export const languageNames: Record<string, string> = { en: 'English', ar: 'العربية' }
export const defaultLocale = 'en'
