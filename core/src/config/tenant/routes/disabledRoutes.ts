import type { RouteKey } from '@/types/config'

/** Pages this tenant does not offer. They are never registered, so their URLs lead to the 404 page. */
export const disabledRoutes: readonly RouteKey[] = []
