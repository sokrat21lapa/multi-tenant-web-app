import type { RoutePermissions } from '@/types/config'

/** Which permissions a user needs per page. Pages that are not listed are open to every user. */
export const routePermissions: RoutePermissions = {
  reports: ['manager'],
  partners: ['partner'],
}
