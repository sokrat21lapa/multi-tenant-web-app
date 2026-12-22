import { onMounted, ref } from 'vue'
import { accountService } from '@/services/index'
import type { AccountSummary, Order } from '@/types/user'

/** Dashboard data. Shared logic lives in core, also for tenants that replace the page itself. */
export function useAccount() {
  const summary = ref<AccountSummary | null>(null)
  const orders = ref<Order[]>([])
  const hasError = ref(false)

  onMounted(async () => {
    try {
      const loaded = await Promise.all([accountService.getSummary(), accountService.getOrders()])
      summary.value = loaded[0]
      orders.value = loaded[1]
    } catch {
      hasError.value = true
    }
  })

  return { summary, orders, hasError }
}
