export interface User {
  id: number
  name: string
  email: string
  country: string
  permissions: string[]
}

export interface Order {
  id: string
  item: string
  total: number
  status: 'delivered' | 'in_transit' | 'processing'
}

export interface AccountSummary {
  openOrders: number
  balance: number
  credits: number
}
