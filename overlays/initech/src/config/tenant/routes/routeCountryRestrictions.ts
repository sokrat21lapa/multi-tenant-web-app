import type { RouteCountryRestrictions } from '@/types/config'

/** Initech does not offer online billing in the US. */
export const routeCountryRestrictions: RouteCountryRestrictions = {
  billing: { deny: ['US'] },
}
