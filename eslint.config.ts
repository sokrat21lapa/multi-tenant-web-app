import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'
import { globalIgnores } from 'eslint/config'
import pluginVue from 'eslint-plugin-vue'

export default defineConfigWithVueTs(
  { name: 'app/files-to-lint', files: ['**/*.{ts,vue,mjs}'] },
  globalIgnores(['dist/**', '.temp-*/**']),

  pluginVue.configs['flat/recommended'],
  vueTsConfigs.recommended,

  {
    name: 'app/component-names',
    files: ['**/pages/**/*.vue'],
    rules: { 'vue/multi-word-component-names': 'off' },
  },
  {
    // Dependencies point one way: overlays know about core, core never knows about a tenant.
    name: 'architecture/core-is-tenant-agnostic',
    files: ['core/src/**/*.{ts,vue}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['**/overlays/**'], message: 'Core must not import from an overlay.' },
            { group: ['@core/*'], message: '"@core/" is for overlays. Use "@/" inside core.' },
          ],
        },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'BinaryExpression[left.name="__TENANT__"], BinaryExpression[right.name="__TENANT__"]',
          message: 'Do not branch on the tenant name. Add an option to config/tenant/ instead.',
        },
      ],
    },
  },
  skipFormatting,
)
