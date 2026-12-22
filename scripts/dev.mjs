// pnpm dev <tenant>   -> one tenant on http://localhost:5173
// pnpm dev:all        -> every tenant side by side, each on its own port
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { assertTenant, listTenants, printOverlay, repoRoot } from './lib/tenants.mjs'

const BASE_PORT = 5173
const arg = process.argv[2] ?? process.env.TENANT

if (arg === '--all') {
  // One process per tenant: each dev server keeps its own TENANT, also across restarts.
  const children = listTenants().map((tenant, index) =>
    spawn(process.execPath, [fileURLToPath(import.meta.url), tenant], {
      stdio: 'inherit',
      env: { ...process.env, PORT: String(BASE_PORT + index) },
    }),
  )
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => children.forEach((child) => child.kill()))
  }
} else {
  try {
    const tenant = assertTenant(arg)
    process.env.TENANT = tenant // read by vite.config.ts
    printOverlay(tenant)

    const server = await createServer({
      configFile: `${repoRoot}/vite.config.ts`,
      server: { port: Number(process.env.PORT ?? BASE_PORT) },
    })
    await server.listen()
    server.printUrls()
  } catch (error) {
    console.error(error instanceof Error ? error.message : error)
    process.exit(1)
  }
}
