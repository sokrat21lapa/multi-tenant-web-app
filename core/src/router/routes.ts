import type { RouteRecordRaw } from 'vue-router'
import { icons } from '@/config/shared/icons'
import { supportedLocales } from '@/utils/i18n'

const FeaturePage = () => import('@/pages/FeaturePage.vue')

/** Every page of the product. Tenants switch pages off or restrict them through config/tenant/routes. */
export const routes: RouteRecordRaw[] = [
  {
    path: '',
    name: 'dashboard',
    component: () => import('@/pages/Dashboard.vue'),
    meta: { key: 'dashboard', title: 'dashboard', layout: 'sidebar', icon: icons.dashboard },
  },
  {
    path: 'orders',
    name: 'orders',
    component: () => import('@/pages/Orders.vue'),
    meta: { key: 'orders', title: 'orders', layout: 'sidebar', icon: icons.orders },
  },
  {
    path: 'billing',
    name: 'billing',
    component: FeaturePage,
    meta: { key: 'billing', title: 'billing', layout: 'sidebar', icon: icons.billing },
  },
  {
    path: 'reports',
    name: 'reports',
    component: FeaturePage,
    meta: { key: 'reports', title: 'reports', layout: 'sidebar', icon: icons.reports },
  },
  {
    path: 'partners',
    name: 'partners',
    component: FeaturePage,
    meta: { key: 'partners', title: 'partners', layout: 'sidebar', icon: icons.partners },
  },
  {
    path: 'settings',
    name: 'settings',
    component: FeaturePage,
    meta: { key: 'settings', title: 'settings', layout: 'sidebar', icon: icons.settings },
  },
  {
    path: 'about-tenant',
    name: 'about-tenant',
    component: () => import('@/pages/AboutTenant.vue'),
    meta: { key: 'about-tenant', title: 'about_tenant', layout: 'sidebar', icon: icons.about },
  },
  {
    path: 'login',
    name: 'login',
    component: () => import('@/pages/Login.vue'),
    meta: { title: 'sign_in', layout: 'centered', public: true },
  },
  {
    path: ':path(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFound.vue'),
    meta: { title: 'not_found', layout: 'centered', public: true },
  },
]

/** Matches only the tenant's own languages, e.g. "/:locale(en|es)". */
export const localePath = `/:locale(${supportedLocales.join('|')})`
