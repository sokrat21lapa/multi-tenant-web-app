import { apiClient } from '@/services/api/client'
import type { AccountSummary, Order } from '@/types/user'

export const accountService = {
  async getSummary(): Promise<AccountSummary> {
    const { data } = await apiClient.get<AccountSummary>('/account/summary')
    return data
  },

  async getOrders(): Promise<Order[]> {
    const { data } = await apiClient.get<Order[]>('/orders')
    return data
  },
}
