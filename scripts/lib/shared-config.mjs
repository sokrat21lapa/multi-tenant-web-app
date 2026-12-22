import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { coreSrc, listOverlayFiles, repoRoot, tenantPaths } from './tenants.mjs'

/**
 * Settings the dev server and the production build must agree on.
 * @param {string} tenant
 */
export function sharedConfig(tenant) {
  return {
    envDir: tenantPaths(tenant).overlayDir,
    cacheDir: path.join(repoRoot, 'node_modules/.vite', tenant),
    plugins: [vue(), tailwindcss()],
    define: {
      __TENANT__: JSON.stringify(tenant),
      __OVERLAY_FILES__: JSON.stringify(listOverlayFiles(tenant)),
    },
    // "@core/" always means the original core file. An overlay uses it to extend the file it replaces.
    alias: { '@core': coreSrc },
  }
}
