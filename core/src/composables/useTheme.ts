import { readonly, ref, watchEffect } from 'vue'
import { config } from '@/config/index'
import { storage } from '@/utils/storage'

const initial = () => {
  if (!config.features.darkMode) return false
  const stored = storage.get('theme')
  return stored ? stored === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
}

const isDark = ref(initial())
watchEffect(() => document.documentElement.classList.toggle('dark', isDark.value))

export function useTheme() {
  return {
    isDark: readonly(isDark),
    toggle() {
      isDark.value = !isDark.value
      storage.set('theme', isDark.value ? 'dark' : 'light')
    },
  }
}
