<script setup lang="ts">
import BaseCard from '@/components/ui/BaseCard.vue'
</script>

<template>
  <h1 class="mb-6 text-2xl font-semibold">{{ $t($route.meta.title) }}</h1>
  <BaseCard class="text-muted">{{ $t('placeholder_text') }}</BaseCard>
</template>
