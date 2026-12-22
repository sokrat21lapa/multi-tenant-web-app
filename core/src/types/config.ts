export interface Brand {
  name: string
  tagline: string
  supportEmail: string
}

export interface ApiConfig {
  /** Backend base URL. Empty means "use the built-in mock API". */
  host: string
}

export interface Features {
  /** Lets users switch between light and dark. Requires a `.dark` palette in assets/theme.css. */
  darkMode: boolean
  /** Lets users shrink the sidebar to icons only. */
  collapsibleSidebar: boolean
}

export interface Links {
  privacyPolicy: string
}

/** Every page a tenant can configure. A typo in an overlay is a type error. */
export type RouteKey =
  'dashboard' | 'orders' | 'billing' | 'reports' | 'partners' | 'settings' | 'about-tenant'

/**
 * - `['a', 'b']`: the user needs at least one of these permissions
 * - `{ all, any }`: the user needs every one of `all` and at least one of `any`
 */
export type PermissionRule = string[] | { all?: string[]; any?: string[] }

/** ISO country codes. `deny` wins over `allow`. */
export interface CountryRule {
  allow?: string[]
  deny?: string[]
}

export type RoutePermissions = Partial<Record<RouteKey, PermissionRule>>
export type RouteCountryRestrictions = Partial<Record<RouteKey, CountryRule>>
