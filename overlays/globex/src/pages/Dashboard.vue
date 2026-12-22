<script setup lang="ts">
// Replaces core's dashboard for this tenant. The layout is its own; data and building blocks
// still come from core.
import OrderList from '@/components/dashboard/OrderList.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import { useAccount } from '@/composables/useAccount'
import { formatMoney } from '@/utils/format'

const { summary, orders, hasError } = useAccount()
</script>

<template>
  <div class="space-y-6">
    <p v-if="hasError" role="alert">{{ $t('load_error') }}</p>
    <div class="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <BaseCard>
        <h1 class="mb-2 font-semibold">{{ $t('recent_orders') }}</h1>
        <OrderList :orders="orders" />
      </BaseCard>
      <div v-if="summary" class="bg-brand p-6 text-brand-contrast">
        <p class="text-sm">{{ $t('balance') }}</p>
        <p class="text-3xl font-bold">{{ formatMoney(summary.balance) }}</p>
        <dl class="mt-8 space-y-2 text-sm">
          <div class="flex justify-between">
            <dt>{{ $t('open_orders') }}</dt>
            <dd class="font-bold">{{ summary.openOrders }}</dd>
          </div>
          <div class="flex justify-between">
            <dt>{{ $t('credits') }}</dt>
            <dd class="font-bold">{{ summary.credits }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</template>
