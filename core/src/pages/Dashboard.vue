<script setup lang="ts">
import OrderList from '@/components/dashboard/OrderList.vue'
import StatCard from '@/components/dashboard/StatCard.vue'
import WelcomeBanner from '@/components/dashboard/WelcomeBanner.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import { useAccount } from '@/composables/useAccount'
import { useUserStore } from '@/stores/userStore'
import { formatMoney } from '@/utils/format'

const userStore = useUserStore()
const { summary, orders, hasError } = useAccount()
</script>

<template>
  <div class="space-y-6">
    <WelcomeBanner :name="userStore.user?.name ?? ''" />
    <p v-if="hasError" role="alert">{{ $t('load_error') }}</p>
    <div v-if="summary" class="grid gap-4 sm:grid-cols-3">
      <StatCard :label="$t('open_orders')" :value="summary.openOrders" />
      <StatCard :label="$t('balance')" :value="formatMoney(summary.balance)" />
      <StatCard :label="$t('credits')" :value="summary.credits" />
    </div>
    <BaseCard v-if="orders.length">
      <h2 class="font-semibold">{{ $t('recent_orders') }}</h2>
      <OrderList :orders="orders" />
    </BaseCard>
  </div>
</template>
