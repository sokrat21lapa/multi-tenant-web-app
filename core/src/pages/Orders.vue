<script setup lang="ts">
import OrderList from '@/components/dashboard/OrderList.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import { useAccount } from '@/composables/useAccount'

const { orders, hasError } = useAccount()
</script>

<template>
  <h1 class="mb-6 text-2xl font-semibold">{{ $t('orders') }}</h1>
  <p v-if="hasError" role="alert">{{ $t('load_error') }}</p>
  <BaseCard v-if="orders.length"><OrderList :orders="orders" /></BaseCard>
</template>
