<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import CenteredLayout from '@/layouts/CenteredLayout.vue'
import SidebarLayout from '@/layouts/SidebarLayout.vue'

const route = useRoute()
const layouts = { sidebar: SidebarLayout, centered: CenteredLayout }
const layout = computed(() => route.meta.layout && layouts[route.meta.layout])
</script>

<template>
  <component :is="layout" v-if="layout">
    <RouterView />
  </component>
</template>
