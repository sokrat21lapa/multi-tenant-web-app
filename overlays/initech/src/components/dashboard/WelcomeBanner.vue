<script setup lang="ts">
import OfficeHours from '@/components/dashboard/OfficeHours.vue'

defineProps<{ name: string }>()
</script>

<template>
  <div
    class="flex flex-wrap items-center justify-between gap-6 rounded-card bg-brand p-8 text-brand-contrast"
  >
    <div>
      <h1 class="text-3xl font-bold">{{ $t('welcome', { name }) }}</h1>
      <p class="mt-1">{{ $t('welcome_text') }}</p>
    </div>
    <OfficeHours />
  </div>
</template>
