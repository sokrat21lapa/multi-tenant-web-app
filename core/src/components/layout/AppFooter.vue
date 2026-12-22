<script setup lang="ts">
import { config } from '@/config/index'
</script>

<template>
  <footer class="flex flex-wrap gap-x-6 gap-y-2 border-t border-line px-6 py-4 text-sm text-muted">
    <span>{{ config.brand.name }}: {{ config.brand.tagline }}</span>
    <a class="ms-auto hover:text-text" :href="`mailto:${config.brand.supportEmail}`">
      {{ $t('support') }}
    </a>
    <a class="hover:text-text" :href="config.links.privacyPolicy">{{ $t('privacy') }}</a>
  </footer>
</template>
