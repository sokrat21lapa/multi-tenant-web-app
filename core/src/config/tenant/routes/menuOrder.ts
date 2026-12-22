import type { RouteKey } from '@/types/config'

/** Side-menu order. Pages that are not listed come last. */
export const menuOrder: readonly RouteKey[] = [
  'dashboard',
  'orders',
  'billing',
  'reports',
  'partners',
  'settings',
  'about-tenant',
]
