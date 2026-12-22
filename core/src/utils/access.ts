import type { CountryRule, PermissionRule } from '@/types/config'

export function hasPermission(rule: PermissionRule | undefined, permissions: readonly string[]) {
  if (!rule) return true
  const { all = [], any = [] } = Array.isArray(rule) ? { any: rule } : rule
  return (
    all.every((permission) => permissions.includes(permission)) &&
    (any.length === 0 || any.some((permission) => permissions.includes(permission)))
  )
}

export function isCountryAllowed(rule: CountryRule | undefined, country: string | undefined) {
  if (!rule) return true
  if (!country) return false
  const { allow = [], deny = [] } = rule
  const code = country.toUpperCase()
  return !deny.includes(code) && (allow.length === 0 || allow.includes(code))
}
