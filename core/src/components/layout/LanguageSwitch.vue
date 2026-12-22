<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { languageNames } from '@/locales/index'

const { locale } = useI18n()
const route = useRoute()
const router = useRouter()

function change(event: Event) {
  const next = (event.target as HTMLSelectElement).value
  void router.replace({ params: { ...route.params, locale: next }, query: route.query })
}
</script>

<template>
  <select
    v-if="Object.keys(languageNames).length > 1"
    class="rounded-card border border-line bg-surface px-2 py-1"
    :aria-label="$t('language')"
    :value="locale"
    @change="change"
  >
    <option v-for="(name, code) in languageNames" :key="code" :value="code">{{ name }}</option>
  </select>
</template>
