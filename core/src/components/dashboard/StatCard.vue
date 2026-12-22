<script setup lang="ts">
import BaseCard from '@/components/ui/BaseCard.vue'

defineProps<{ label: string; value: string | number }>()
</script>

<template>
  <BaseCard>
    <p class="text-sm text-muted">{{ label }}</p>
    <p class="mt-1 text-2xl font-semibold">{{ value }}</p>
  </BaseCard>
</template>
