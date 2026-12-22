<script setup lang="ts">
defineProps<{ name: string }>()
</script>

<template>
  <div>
    <h1 class="text-2xl font-semibold">{{ $t('welcome', { name }) }}</h1>
    <p class="mt-1 text-muted">{{ $t('welcome_text') }}</p>
  </div>
</template>
