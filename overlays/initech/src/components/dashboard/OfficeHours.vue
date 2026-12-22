<script setup lang="ts">
// Exists only for this tenant. Core has no such file and does not know about it.
import { config } from '@/config/index'
</script>

<template>
  <p class="text-sm" dir="ltr">
    <span class="block font-bold">Mon to Fri, 9:00 to 17:00</span>
    <a class="underline" :href="`mailto:${config.brand.supportEmail}`">
      {{ config.brand.supportEmail }}
    </a>
  </p>
</template>
