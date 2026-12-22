<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseCard from '@/components/ui/BaseCard.vue'
import { config } from '@/config/index'
import { demoUsers } from '@/services/mock/data'
import { useUserStore } from '@/stores/userStore'

const userStore = useUserStore()
const route = useRoute()
const router = useRouter()
const hasError = ref(false)

async function signIn(email: string) {
  hasError.value = false
  try {
    await userStore.login(email)
  } catch {
    hasError.value = true
    return
  }
  const { redirect } = route.query
  // Only follow paths inside this app, never "//other-site.example".
  const isLocal = typeof redirect === 'string' && /^\/(?![/\\])/.test(redirect)
  await router.push(isLocal ? redirect : { name: 'dashboard' })
}
</script>

<template>
  <BaseCard class="w-full max-w-md">
    <h1 class="text-2xl font-semibold">{{ config.brand.name }}</h1>
    <p class="mt-1 mb-5 text-sm text-muted">{{ $t('sign_in_text') }}</p>
    <p v-if="hasError" role="alert" class="mb-4 text-sm">{{ $t('load_error') }}</p>
    <div class="space-y-3">
      <button
        v-for="user in demoUsers"
        :key="user.id"
        type="button"
        class="flex w-full items-center justify-between rounded-card bg-brand px-4 py-3 text-brand-contrast hover:opacity-90"
        @click="signIn(user.email)"
      >
        <span class="font-medium">{{ user.name }}</span>
        <span class="text-sm" dir="ltr">{{ user.permissions.at(-1) }}, {{ user.country }}</span>
      </button>
    </div>
  </BaseCard>
</template>
