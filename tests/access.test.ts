import { describe, expect, it } from 'vitest'
import { hasPermission, isCountryAllowed } from '@/utils/access'

describe('hasPermission', () => {
  it('allows everyone when there is no rule', () => {
    expect(hasPermission(undefined, [])).toBe(true)
  })

  it('treats a list as "any of these"', () => {
    expect(hasPermission(['partner', 'manager'], ['manager'])).toBe(true)
    expect(hasPermission(['partner', 'manager'], ['customer'])).toBe(false)
  })

  it('requires both sides of an { all, any } rule', () => {
    const rule = { all: ['customer'], any: ['partner', 'manager'] }
    expect(hasPermission(rule, ['customer', 'partner'])).toBe(true)
    expect(hasPermission(rule, ['customer'])).toBe(false)
    expect(hasPermission(rule, ['partner'])).toBe(false)
  })
})

describe('isCountryAllowed', () => {
  it('allows everyone when there is no rule', () => {
    expect(isCountryAllowed(undefined, undefined)).toBe(true)
  })

  it('rejects an unknown country as soon as a rule exists', () => {
    expect(isCountryAllowed({ deny: ['US'] }, undefined)).toBe(false)
  })

  it('applies allow and deny lists, and deny wins', () => {
    expect(isCountryAllowed({ allow: ['DE'] }, 'de')).toBe(true)
    expect(isCountryAllowed({ allow: ['DE'] }, 'US')).toBe(false)
    expect(isCountryAllowed({ allow: ['US'], deny: ['US'] }, 'US')).toBe(false)
  })
})
