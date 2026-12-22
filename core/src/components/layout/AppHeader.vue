<script setup lang="ts">
import { useRouter } from 'vue-router'
import LanguageSwitch from '@/components/layout/LanguageSwitch.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import { useTheme } from '@/composables/useTheme'
import { config } from '@/config/index'
import { useUserStore } from '@/stores/userStore'

defineProps<{ showLogo?: boolean; showMenuButton?: boolean }>()
defineEmits<{ toggleMenu: [] }>()

const userStore = useUserStore()
const router = useRouter()
const { isDark, toggle } = useTheme()

function signOut() {
  userStore.logout()
  void router.push({ name: 'login' })
}
</script>

<template>
  <header class="flex h-16 items-center gap-3 border-b border-line bg-surface px-6">
    <button
      v-if="showMenuButton"
      type="button"
      class="md:hidden"
      :aria-label="$t('toggle_menu')"
      @click="$emit('toggleMenu')"
    >
      <BaseIcon path="M4 6h16M4 12h16M4 18h16" />
    </button>
    <img v-if="showLogo" src="/logo.svg" :alt="config.brand.name" class="h-8" />

    <div class="ms-auto flex items-center gap-4 text-sm">
      <button
        v-if="config.features.darkMode"
        type="button"
        :aria-label="$t('toggle_theme')"
        :aria-pressed="isDark"
        @click="toggle"
      >
        <BaseIcon path="M20 14.5A8.5 8.5 0 119.5 4a7 7 0 0010.5 10.5z" />
      </button>
      <LanguageSwitch />
      <template v-if="userStore.user">
        <span class="text-muted max-sm:hidden">
          {{ userStore.user.name }} ({{ userStore.user.country }})
        </span>
        <button type="button" class="font-medium text-brand" @click="signOut">
          {{ $t('sign_out') }}
        </button>
      </template>
    </div>
  </header>
</template>
