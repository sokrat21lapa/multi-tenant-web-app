// Single source of truth for "which tenants exist and where do their files live".
// Tenants are discovered from the overlays/ folder, so nothing has to be registered by hand.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
export const coreDir = path.join(repoRoot, 'core')
export const coreSrc = path.join(coreDir, 'src')
export const overlaysDir = path.join(repoRoot, 'overlays')

/** @returns {string[]} */
export function listTenants() {
  return fs
    .readdirSync(overlaysDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => fs.existsSync(path.join(overlaysDir, name, 'index.html')))
    .sort()
}

/**
 * Validates a tenant name, so a typo fails loudly instead of silently building plain core.
 * @param {string | undefined} name
 */
export function assertTenant(name) {
  const tenants = listTenants()
  if (!name || !tenants.includes(name)) {
    const problem = name ? `Unknown tenant "${name}".` : 'No tenant specified.'
    throw new Error(`${problem} Available tenants: ${tenants.join(', ')}`)
  }
  return name
}

/** @param {string} tenant */
export function tenantPaths(tenant) {
  const overlayDir = path.join(overlaysDir, tenant)
  return {
    overlayDir,
    overlaySrc: path.join(overlayDir, 'src'),
    overlayPublic: path.join(overlayDir, 'public'),
    // Sits at the same depth as core/, so relative paths inside CSS mean the same in both places.
    mergedDir: path.join(repoRoot, `.temp-${tenant}`),
    outDir: path.join(repoRoot, 'dist', tenant),
  }
}

/**
 * Lists every file below `dir` as POSIX-style relative paths.
 * @param {string} dir
 * @returns {string[]}
 */
export function listFiles(dir) {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(dir, path.join(entry.parentPath, entry.name)))
    .map((file) => file.split(path.sep).join('/'))
    .sort()
}

/**
 * Describes what an overlay changes: files that replace a core file, and files that are new.
 * @param {string} tenant
 * @returns {{ path: string, kind: 'override' | 'addition' }[]}
 */
export function listOverlayFiles(tenant) {
  const { overlayDir } = tenantPaths(tenant)
  return listFiles(overlayDir)
    .filter((file) => file.startsWith('src/') || file.startsWith('public/'))
    .map((file) => ({
      path: file,
      kind: fs.existsSync(path.join(coreDir, file)) ? 'override' : 'addition',
    }))
}

/**
 * Materialises the tenant's app: a copy of core with the overlay copied on top.
 * @param {string} tenant
 * @param {string} [mergedDir]
 */
export function mergeTenant(tenant, mergedDir = tenantPaths(tenant).mergedDir) {
  const { overlayDir } = tenantPaths(tenant)
  /** @param {string} source */
  const filter = (source) => path.basename(source) !== 'tsconfig.json'

  fs.rmSync(mergedDir, { recursive: true, force: true })
  fs.cpSync(coreDir, mergedDir, { recursive: true, filter })
  fs.cpSync(overlayDir, mergedDir, { recursive: true, force: true, filter })
  return mergedDir
}

/** @param {string} tenant */
export function printOverlay(tenant) {
  console.log(`\nTenant: ${tenant}`)
  for (const { path: file, kind } of listOverlayFiles(tenant)) {
    console.log(`  ${kind === 'override' ? '~ override' : '+ addition'}  ${file}`)
  }
  console.log('')
}
