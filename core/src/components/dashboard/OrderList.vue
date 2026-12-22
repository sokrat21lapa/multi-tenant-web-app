<script setup lang="ts">
import type { Order } from '@/types/user'
import { formatMoney } from '@/utils/format'

defineProps<{ orders: Order[] }>()
</script>

<template>
  <ul class="divide-y divide-line">
    <li v-for="order in orders" :key="order.id" class="flex items-center gap-4 py-3 text-sm">
      <span class="w-16 text-muted">{{ order.id }}</span>
      <span class="flex-1 font-medium">{{ order.item }}</span>
      <span class="text-muted">{{ $t(`status_${order.status}`) }}</span>
      <span class="w-20 text-end tabular-nums">{{ formatMoney(order.total) }}</span>
    </li>
  </ul>
</template>
