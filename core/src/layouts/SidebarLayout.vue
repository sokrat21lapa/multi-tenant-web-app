<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import SideMenu from '@/components/layout/SideMenu.vue'

const isMenuOpen = ref(false)
const route = useRoute()
watch(
  () => route.path,
  () => (isMenuOpen.value = false),
)
</script>

<template>
  <div class="flex min-h-screen">
    <div
      v-if="isMenuOpen"
      class="fixed inset-0 z-10 bg-black/40 md:hidden"
      @click="isMenuOpen = false"
    />
    <SideMenu
      class="z-20 max-md:fixed max-md:inset-y-0 max-md:start-0"
      :class="{ 'max-md:hidden': !isMenuOpen }"
    />
    <div class="flex min-w-0 flex-1 flex-col">
      <AppHeader show-menu-button @toggle-menu="isMenuOpen = !isMenuOpen" />
      <main class="mx-auto w-full max-w-5xl flex-1 p-6"><slot /></main>
      <AppFooter />
    </div>
  </div>
</template>
