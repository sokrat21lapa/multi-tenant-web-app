// Type-checks the tooling, then the app once per tenant. Each overlay's tsconfig resolves "@/"
// to the overlay first and core second, so a tenant file that breaks core's contract fails here.
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import path from 'node:path'
import { listTenants, repoRoot } from './lib/tenants.mjs'

const require = createRequire(import.meta.url)
const vueTsc = path.join(path.dirname(require.resolve('vue-tsc/package.json')), 'bin/vue-tsc.js')

const projects = ['tsconfig.json', 'core/tsconfig.json']
for (const tenant of listTenants()) projects.push(`overlays/${tenant}/tsconfig.json`)

let failed = false
for (const project of projects) {
  console.log(`Checking ${project}`)
  const { status } = spawnSync(process.execPath, [vueTsc, '--noEmit', '-p', project], {
    cwd: repoRoot,
    stdio: 'inherit',
  })
  failed ||= status !== 0
}
process.exit(failed ? 1 : 0)
