import { apiClient } from '@/services/api/client'
import type { User } from '@/types/user'

export const authService = {
  async login(email: string): Promise<string> {
    const { data } = await apiClient.post<{ token: string }>('/auth/login', { email })
    return data.token
  },

  async getCurrentUser(): Promise<User> {
    const { data } = await apiClient.get<User>('/auth/me')
    return data
  },
}
