import axios from 'axios'
import { config } from '@/config/index'
import { mockAdapter } from '@/services/mock/adapter'
import { storage } from '@/utils/storage'

/**
 * The one HTTP client of the app. Without a configured host, requests are answered by the mock
 * adapter; services and components are the same in both cases.
 */
export const apiClient = axios.create({
  baseURL: config.api.host || undefined,
  adapter: config.api.host ? undefined : mockAdapter,
  timeout: 30_000,
})

apiClient.interceptors.request.use((request) => {
  const token = storage.get('token')
  if (token) request.headers.set('Authorization', `Bearer ${token}`)
  return request
})

let onUnauthorized = () => {}

/** Lets the app react to an expired session without the client depending on store or router. */
export function setUnauthorizedHandler(handler: () => void) {
  onUnauthorized = handler
}

apiClient.interceptors.response.use(undefined, (error: unknown) => {
  if (axios.isAxiosError(error) && error.response?.status === 401) onUnauthorized()
  return Promise.reject(error)
})
