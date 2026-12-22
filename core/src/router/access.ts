import { config } from '@/config/index'
import type { RouteKey } from '@/types/config'
import type { User } from '@/types/user'
import { hasPermission, isCountryAllowed } from '@/utils/access'

export const isRouteEnabled = (key: RouteKey | undefined) =>
  !key || !config.disabledRoutes.includes(key)

/** Used by the router and the side menu, so the menu never shows a link the guard would reject. */
export const canAccessRoute = (key: RouteKey | undefined, user: User | null) =>
  !key ||
  (isRouteEnabled(key) &&
    hasPermission(config.routePermissions[key], user?.permissions ?? []) &&
    isCountryAllowed(config.routeCountryRestrictions[key], user?.country))
