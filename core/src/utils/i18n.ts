import { createI18n } from 'vue-i18n'
import { defaultLocale, messages } from '@/locales/index'
import { storage } from '@/utils/storage'

const RTL_LOCALES = ['ar', 'fa', 'he', 'ur']

export const supportedLocales = Object.keys(messages)

export const i18n = createI18n({
  legacy: false,
  locale: defaultLocale,
  fallbackLocale: defaultLocale,
  messages,
})

export const isSupportedLocale = (locale: unknown): locale is string =>
  typeof locale === 'string' && supportedLocales.includes(locale)

/** Last used language, then browser language, then the tenant's default. */
export function preferredLocale(): string {
  const candidates = [storage.get('locale'), navigator.language.split('-')[0]]
  return candidates.find(isSupportedLocale) ?? defaultLocale
}

export function setLocale(locale: string) {
  i18n.global.locale.value = locale
  storage.set('locale', locale)
  document.documentElement.lang = locale
  document.documentElement.dir = RTL_LOCALES.includes(locale) ? 'rtl' : 'ltr'
}
