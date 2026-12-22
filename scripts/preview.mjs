// pnpm preview <tenant>  -> serves the production build from dist/<tenant>
import fs from 'node:fs'
import { preview } from 'vite'
import { assertTenant, tenantPaths } from './lib/tenants.mjs'

try {
  const tenant = assertTenant(process.argv[2] ?? process.env.TENANT)
  const { outDir } = tenantPaths(tenant)
  if (!fs.existsSync(outDir)) throw new Error(`Nothing to preview. Run: pnpm build ${tenant}`)

  const server = await preview({ configFile: false, build: { outDir } })
  server.printUrls()
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
}
