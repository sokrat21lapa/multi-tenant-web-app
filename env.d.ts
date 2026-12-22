/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Backend base URL. Leave empty to use the built-in mock API. */
  readonly VITE_API_HOST?: string
}

/** Name of the active tenant, injected at build time. */
declare const __TENANT__: string

/** Files the active overlay contributes, injected at build time (used by the "About this tenant" page). */
declare const __OVERLAY_FILES__: { path: string; kind: 'override' | 'addition' }[]
