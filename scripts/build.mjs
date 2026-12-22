// pnpm build <tenant>  -> dist/<tenant>
// pnpm build:all       -> dist/<tenant> for every tenant
//
// Add --keep-temp to inspect the merged source tree that was built.
import fs from 'node:fs'
import path from 'node:path'
import { build } from 'vite'
import { sharedConfig } from './lib/shared-config.mjs'
import {
  assertTenant,
  listTenants,
  mergeTenant,
  printOverlay,
  tenantPaths,
} from './lib/tenants.mjs'

const args = process.argv.slice(2)
const keepTemp = args.includes('--keep-temp')
const requested = args.find((arg) => !arg.startsWith('--')) ?? process.env.TENANT

/** @param {string} tenant */
async function buildTenant(tenant) {
  printOverlay(tenant)
  const { outDir } = tenantPaths(tenant)

  // 1. Merge core + overlay into a plain, self-contained source tree.
  const mergedDir = mergeTenant(tenant)

  try {
    // 2. Build that tree like any ordinary Vite app. No overlay logic is involved from here on.
    const { alias, ...shared } = sharedConfig(tenant)
    await build({
      ...shared,
      configFile: false,
      root: mergedDir,
      resolve: { alias: { ...alias, '@': path.join(mergedDir, 'src') } },
      build: {
        outDir,
        emptyOutDir: true,
        rollupOptions: {
          output: {
            manualChunks: {
              vue: ['vue', 'vue-router', 'pinia'],
              i18n: ['vue-i18n'],
              http: ['axios'],
            },
          },
        },
      },
    })
  } finally {
    // 3. Clean up.
    if (!keepTemp) fs.rmSync(mergedDir, { recursive: true, force: true })
  }
}

try {
  const tenants = args.includes('--all') ? listTenants() : [assertTenant(requested)]
  for (const tenant of tenants) await buildTenant(tenant)
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
}
