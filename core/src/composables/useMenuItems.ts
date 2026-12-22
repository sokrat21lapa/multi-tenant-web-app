import { computed } from 'vue'
import { config } from '@/config/index'
import { canAccessRoute } from '@/router/access'
import { routes } from '@/router/routes'
import { useUserStore } from '@/stores/userStore'

const position = (key: (typeof config.menuOrder)[number]) => {
  const index = config.menuOrder.indexOf(key)
  return index === -1 ? config.menuOrder.length : index
}

export function useMenuItems() {
  const userStore = useUserStore()

  return computed(() =>
    routes
      .flatMap(({ meta }) =>
        meta?.key && meta.icon ? [{ key: meta.key, title: meta.title, icon: meta.icon }] : [],
      )
      .filter(({ key }) => canAccessRoute(key, userStore.user))
      .sort((a, b) => position(a.key) - position(b.key)),
  )
}
