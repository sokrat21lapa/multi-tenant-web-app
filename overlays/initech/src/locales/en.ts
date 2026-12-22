// "@core/" points at the file being replaced, so only the differences are listed here.
import { en as coreEn } from '@core/locales/en'
import type { Messages } from '@/locales/types'

export const en: Messages = {
  ...coreEn,
  orders: 'Purchases',
  open_orders: 'Open purchases',
  recent_orders: 'Recent purchases',
  welcome: 'Good to see you, {name}!',
}
