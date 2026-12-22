// Collects the tenant config in one object. Every import below can be replaced by an overlay.
import { api } from '@/config/tenant/api'
import { brand } from '@/config/tenant/brand'
import { features } from '@/config/tenant/features'
import { links } from '@/config/tenant/links'
import { disabledRoutes } from '@/config/tenant/routes/disabledRoutes'
import { menuOrder } from '@/config/tenant/routes/menuOrder'
import { routeCountryRestrictions } from '@/config/tenant/routes/routeCountryRestrictions'
import { routePermissions } from '@/config/tenant/routes/routePermissions'

export const config = {
  api,
  brand,
  features,
  links,
  disabledRoutes,
  menuOrder,
  routeCountryRestrictions,
  routePermissions,
}
