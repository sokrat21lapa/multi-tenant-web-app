import { createRouter, createWebHistory } from 'vue-router'
import { config } from '@/config/index'
import { canAccessRoute, isRouteEnabled } from '@/router/access'
import { localePath, routes } from '@/router/routes'
import { useUserStore } from '@/stores/userStore'
import { i18n, isSupportedLocale, preferredLocale, setLocale } from '@/utils/i18n'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // 1. Tenant guard: pages the tenant switched off are never registered.
    { path: localePath, children: routes.filter((route) => isRouteEnabled(route.meta?.key)) },
    // URLs without a known language get the preferred one: "/orders" -> "/en/orders".
    {
      path: '/:path(.*)*',
      redirect: (to) => ({
        path: `/${preferredLocale()}${to.path === '/' ? '' : to.path}`,
        query: to.query,
      }),
    },
  ],
})

router.beforeEach(async (to) => {
  const { locale } = to.params
  if (isSupportedLocale(locale)) setLocale(locale)

  // 2. Auth guard
  const userStore = useUserStore()
  if (to.name === 'login' && userStore.isAuthenticated) {
    return { name: 'dashboard', params: { locale } }
  }
  if (to.meta.public) return true

  const toLogin = { name: 'login', params: { locale }, query: { redirect: to.fullPath } }
  if (!userStore.isAuthenticated) return toLogin
  try {
    await userStore.ensureUser()
  } catch {
    userStore.logout()
    return toLogin
  }

  // 3. Permission guard and 4. country guard, both driven by the tenant's config
  if (!canAccessRoute(to.meta.key, userStore.user)) {
    return { name: 'not-found', params: { locale, path: to.path.split('/').slice(2) } }
  }
  return true
})

router.afterEach((to) => {
  if (to.meta.title) document.title = `${i18n.global.t(to.meta.title)} | ${config.brand.name}`
})
