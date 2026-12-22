import type { AccountSummary, Order, User } from '@/types/user'

/** Demo users. They differ in permissions and country to make the route guards visible. */
export const demoUsers: User[] = [
  {
    id: 1,
    name: 'Casey',
    email: 'customer@demo.example',
    country: 'US',
    permissions: ['customer'],
  },
  {
    id: 2,
    name: 'Parker',
    email: 'partner@demo.example',
    country: 'DE',
    permissions: ['customer', 'partner'],
  },
  {
    id: 3,
    name: 'Morgan',
    email: 'manager@demo.example',
    country: 'GB',
    permissions: ['customer', 'manager'],
  },
]

export const summary: AccountSummary = { openOrders: 3, balance: 1280.5, credits: 240 }

export const orders: Order[] = [
  { id: 'A-1042', item: 'Standing desk', total: 480, status: 'in_transit' },
  { id: 'A-1041', item: 'Desk lamp', total: 65.5, status: 'processing' },
  { id: 'A-1038', item: 'Office chair', total: 320, status: 'processing' },
  { id: 'A-1025', item: 'Notebook set', total: 24, status: 'delivered' },
]
