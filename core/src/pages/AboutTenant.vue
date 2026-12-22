<script setup lang="ts">
import BaseCard from '@/components/ui/BaseCard.vue'
import { config } from '@/config/index'
import { languageNames } from '@/locales/index'

// A developer-facing page: shows what the overlay system did for the running tenant.
const tenant = __TENANT__
const files = __OVERLAY_FILES__

const settings = {
  Languages: Object.values(languageNames).join(', '),
  'Dark mode': config.features.darkMode ? 'yes' : 'no',
  'Collapsible sidebar': config.features.collapsibleSidebar ? 'yes' : 'no',
  'Disabled pages': config.disabledRoutes.join(', ') || 'none',
  'Permission rules': JSON.stringify(config.routePermissions),
  'Country rules': JSON.stringify(config.routeCountryRestrictions),
  API: config.api.host || 'built-in mock',
}
</script>

<template>
  <h1 class="mb-6 text-2xl font-semibold">{{ $t('about_tenant') }}</h1>
  <div class="space-y-6" dir="ltr">
    <BaseCard>
      <h2 class="mb-3 font-semibold">Active config: {{ tenant }}</h2>
      <dl class="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[12rem_1fr]">
        <template v-for="(value, label) in settings" :key="label">
          <dt class="text-muted">{{ label }}</dt>
          <dd class="break-words">{{ value }}</dd>
        </template>
      </dl>
    </BaseCard>
    <BaseCard>
      <h2 class="mb-3 font-semibold">Files from overlays/{{ tenant }}</h2>
      <ul class="space-y-1 font-mono text-sm">
        <li v-for="file in files" :key="file.path" class="flex gap-4">
          <span
            class="w-20 shrink-0"
            :class="file.kind === 'override' ? 'text-brand' : 'text-muted'"
          >
            {{ file.kind }}
          </span>
          <span class="break-all">{{ file.path }}</span>
        </li>
      </ul>
    </BaseCard>
  </div>
</template>
