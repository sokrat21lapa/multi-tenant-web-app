import path from 'node:path'
import { defineConfig } from 'vite'
import { overlayPlugin } from './scripts/lib/overlay-plugin.mjs'
import { sharedConfig } from './scripts/lib/shared-config.mjs'
import { assertTenant, coreDir, repoRoot, tenantPaths } from './scripts/lib/tenants.mjs'

// Development only. Production builds go through scripts/build.mjs.
export default defineConfig(() => {
  const tenant = assertTenant(process.env.TENANT)
  const { plugins, alias, ...shared } = sharedConfig(tenant)

  return {
    ...shared,
    root: tenantPaths(tenant).overlayDir,
    publicDir: path.join(coreDir, 'public'),
    plugins: [overlayPlugin(tenant), ...plugins],
    // "@/" is deliberately not an alias here: the overlay plugin resolves it per file.
    resolve: { alias },
    server: { fs: { allow: [repoRoot] } },
  }
})
