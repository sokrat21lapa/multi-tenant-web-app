import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { authService } from '@/services/index'
import type { User } from '@/types/user'
import { storage } from '@/utils/storage'

export const useUserStore = defineStore('user', () => {
  const token = ref(storage.get('token'))
  const user = ref<User | null>(null)
  const isAuthenticated = computed(() => token.value !== null)

  async function login(email: string) {
    token.value = await authService.login(email)
    storage.set('token', token.value)
  }

  function logout() {
    token.value = null
    user.value = null
    storage.remove('token')
  }

  /** Loads the user behind a stored token, e.g. after a page refresh. */
  async function ensureUser() {
    if (isAuthenticated.value && !user.value) user.value = await authService.getCurrentUser()
  }

  return { user, isAuthenticated, login, logout, ensureUser }
})
