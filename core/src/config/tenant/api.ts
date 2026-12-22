import type { ApiConfig } from '@/types/config'

// Read from overlays/<tenant>/.env, see .env.example in the same folder.
export const api: ApiConfig = {
  host: import.meta.env.VITE_API_HOST ?? '',
}
