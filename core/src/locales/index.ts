// The languages this tenant offers. Overlays replace this file to pick their own set;
// languages that are not imported here never reach the tenant's bundle.
import { en } from '@/locales/en'
import type { Messages } from '@/locales/types'

export const messages: Record<string, Messages> = { en }
export const languageNames: Record<string, string> = { en: 'English' }
export const defaultLocale = 'en'
