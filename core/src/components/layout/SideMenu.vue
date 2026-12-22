<script setup lang="ts">
import { ref } from 'vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import { useMenuItems } from '@/composables/useMenuItems'
import { config } from '@/config/index'

const items = useMenuItems()
const isCollapsed = ref(false)
</script>

<template>
  <aside
    class="flex shrink-0 flex-col border-e border-line bg-sidebar text-sidebar-text"
    :class="isCollapsed ? 'w-18' : 'w-60'"
  >
    <div class="flex h-16 items-center overflow-hidden px-5">
      <img v-if="!isCollapsed" src="/logo.svg" :alt="config.brand.name" class="h-8" />
      <img v-else src="/favicon.svg" :alt="config.brand.name" class="size-8" />
    </div>
    <nav class="flex flex-1 flex-col gap-1 p-3">
      <RouterLink
        v-for="item in items"
        :key="item.key"
        :to="{ name: item.key, params: { locale: $route.params.locale } }"
        class="flex items-center gap-3 rounded-card px-3 py-2 text-sm font-medium hover:bg-brand/10"
        exact-active-class="bg-brand text-brand-contrast hover:bg-brand"
        :title="$t(item.title)"
      >
        <BaseIcon :path="item.icon" />
        <span :class="{ 'sr-only': isCollapsed }">{{ $t(item.title) }}</span>
      </RouterLink>
    </nav>
    <button
      v-if="config.features.collapsibleSidebar"
      type="button"
      class="m-3 flex justify-center rounded-card border border-line p-2 max-md:hidden"
      :aria-label="$t('collapse_menu')"
      :aria-expanded="!isCollapsed"
      @click="isCollapsed = !isCollapsed"
    >
      <BaseIcon
        path="M15 6l-6 6 6 6"
        :class="isCollapsed ? 'rotate-180 rtl:rotate-0' : 'rtl:rotate-180'"
      />
    </button>
  </aside>
</template>
