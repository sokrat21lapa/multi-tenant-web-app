import 'vue-router'
import type { MessageKey } from '@/locales/types'
import type { RouteKey } from '@/types/config'

declare module 'vue-router' {
  interface RouteMeta {
    /** Links the route to the tenant's access rules. */
    key?: RouteKey
    title: MessageKey
    layout: 'sidebar' | 'centered'
    public?: boolean
    /** SVG path. Routes with an icon appear in the side menu. */
    icon?: string
  }
}
