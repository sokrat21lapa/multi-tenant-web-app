import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: { alias: { '@': new URL('./core/src', import.meta.url).pathname } },
  test: { include: ['tests/**/*.test.ts'] },
})
