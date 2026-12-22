import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createOverlayResolver } from '../scripts/lib/overlay-plugin.mjs'
import {
  assertTenant,
  coreSrc,
  listFiles,
  listTenants,
  mergeTenant,
  tenantPaths,
} from '../scripts/lib/tenants.mjs'

describe('overlay resolver', () => {
  const { overlaySrc } = tenantPaths('globex')
  const resolve = createOverlayResolver({ overlaySrc, coreSrc })

  it('prefers the overlay file', () => {
    expect(resolve('@/pages/Dashboard.vue')).toBe(path.join(overlaySrc, 'pages/Dashboard.vue'))
  })

  it('falls back to core', () => {
    expect(resolve('@/pages/Orders.vue')).toBe(path.join(coreSrc, 'pages/Orders.vue'))
  })

  it('resolves imports without an extension', () => {
    expect(resolve('@/config/tenant/features')).toBe(
      path.join(overlaySrc, 'config/tenant/features.ts'),
    )
  })

  it('applies the overlay to relative imports inside core', () => {
    const importer = path.join(coreSrc, 'router/routes.ts')
    expect(resolve('../pages/Dashboard.vue', importer)).toBe(
      path.join(overlaySrc, 'pages/Dashboard.vue'),
    )
  })

  it('keeps the query string', () => {
    expect(resolve('@/pages/Orders.vue?raw')).toBe(path.join(coreSrc, 'pages/Orders.vue?raw'))
  })

  it('leaves packages and unknown files to Vite', () => {
    expect(resolve('vue')).toBeNull()
    expect(resolve('@core/locales/en')).toBeNull()
    expect(resolve('@/does/not/exist')).toBeNull()
  })
})

it('rejects an unknown tenant', () => {
  expect(() => assertTenant('nope')).toThrow(/Available tenants: .*acme/)
})

// Dev resolves files virtually, the build copies them. This keeps both in agreement.
describe.each(listTenants())('dev and build see the same app: %s', (tenant) => {
  const { overlaySrc } = tenantPaths(tenant)
  // Not the build's own folder, so tests and builds can run at the same time.
  const mergedDir = fs.mkdtempSync(path.join(os.tmpdir(), `merged-${tenant}-`))
  const mergedSrc = path.join(mergedDir, 'src')

  beforeAll(() => void mergeTenant(tenant, mergedDir))
  afterAll(() => fs.rmSync(mergedDir, { recursive: true, force: true }))

  it('resolves every merged file to identical content', () => {
    const resolve = createOverlayResolver({ overlaySrc, coreSrc })
    const files = listFiles(mergedSrc)
    expect(files.length).toBeGreaterThan(0)

    for (const file of files) {
      const devFile = resolve(`@/${file}`)
      expect(devFile, file).not.toBeNull()
      expect(fs.readFileSync(devFile!, 'utf8'), file).toBe(
        fs.readFileSync(path.join(mergedSrc, file), 'utf8'),
      )
    }
  })
})
