<script setup lang="ts">
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader show-logo />
    <main class="flex flex-1 items-center justify-center p-6"><slot /></main>
    <AppFooter />
  </div>
</template>
