import fs from 'node:fs'
import path from 'node:path'
import { normalizePath } from 'vite'
import { coreDir, coreSrc, tenantPaths } from './tenants.mjs'

const SUFFIXES = ['', '.ts', '.js', '.vue', '.json', '/index.ts']

/** @param {string} root @param {string} file */
const isInside = (root, file) => file.startsWith(root + path.sep)

/** @param {string} file */
const isFile = (file) => fs.statSync(file, { throwIfNoEntry: false })?.isFile() ?? false

/**
 * Builds the lookup at the heart of the architecture:
 *
 *   "@/pages/Dashboard.vue"
 *      1. overlays/<tenant>/src/pages/Dashboard.vue   (if the tenant has one)
 *      2. core/src/pages/Dashboard.vue                (otherwise)
 *
 * @param {{ overlaySrc: string, coreSrc: string }} roots
 */
export function createOverlayResolver(roots) {
  const searchOrder = [roots.overlaySrc, roots.coreSrc]

  /**
   * Turns an import into a path relative to "src", or null when it is not app code.
   * @param {string} source
   * @param {string | undefined} importer
   */
  function toLogicalPath(source, importer) {
    if (source.startsWith('@/')) return source.slice('@/'.length)
    if (source.startsWith('/src/')) return source.slice('/src/'.length)

    if (importer && /^\.\.?\//.test(source)) {
      const importerFile = path.normalize(importer.split('?')[0])
      const root = searchOrder.find((dir) => isInside(dir, importerFile))
      if (!root) return null
      const target = path.resolve(path.dirname(importerFile), source)
      return isInside(root, target) ? path.relative(root, target) : null
    }
    return null
  }

  /**
   * @param {string} source
   * @param {string} [importer]
   * @returns {string | null}
   */
  return function resolve(source, importer) {
    const [request, query] = source.split('?')
    const logicalPath = toLogicalPath(request, importer)
    if (logicalPath === null) return null

    for (const root of searchOrder) {
      for (const suffix of SUFFIXES) {
        const candidate = path.join(root, logicalPath + suffix)
        if (isFile(candidate)) return query ? `${candidate}?${query}` : candidate
      }
    }
    return null
  }
}

/**
 * Dev-server plugin: resolves the overlay virtually, without copying any files.
 * Edits in core/ and overlays/ are both picked up by HMR.
 *
 * @param {string} tenant
 * @returns {import('vite').Plugin}
 */
export function overlayPlugin(tenant) {
  const { overlayDir, overlaySrc, overlayPublic } = tenantPaths(tenant)
  const resolve = createOverlayResolver({ overlaySrc, coreSrc })

  return {
    name: 'tenant-overlay',
    enforce: 'pre',

    resolveId(source, importer) {
      const resolved = resolve(source, importer)
      return resolved && normalizePath(resolved)
    },

    async configureServer(server) {
      // Static files follow the same rule as modules: overlay first, then core (Vite's publicDir).
      const { default: sirv } = await import('sirv')
      if (fs.existsSync(overlayPublic)) {
        server.middlewares.use(sirv(overlayPublic, { dev: true, etag: true }))
      }

      // Adding or deleting a file can change which version wins, so already-resolved imports
      // are stale. Restarting the server is the simplest way to stay correct.
      server.watcher.add([overlayDir, coreDir])
      /** @param {string} file */
      const onTreeChange = (file) => {
        if (isInside(overlaySrc, path.normalize(file))) void server.restart()
      }
      server.watcher.on('add', onTreeChange)
      server.watcher.on('unlink', onTreeChange)
    },
  }
}
