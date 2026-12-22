/** localStorage with a tenant prefix, so tenants that share an origin (localhost) stay separate. */
const prefixed = (key: string) => `${__TENANT__}:${key}`

export const storage = {
  get: (key: string) => localStorage.getItem(prefixed(key)),
  set: (key: string, value: string) => localStorage.setItem(prefixed(key), value),
  remove: (key: string) => localStorage.removeItem(prefixed(key)),
}
