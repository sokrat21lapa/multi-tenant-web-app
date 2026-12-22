import type { RoutePermissions } from '@/types/config'

/** Globex opens reports to every customer. In core they are for managers only. */
export const routePermissions: RoutePermissions = {
  reports: ['customer'],
}
