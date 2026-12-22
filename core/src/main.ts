import { createPinia } from 'pinia'
import { createApp } from 'vue'
import '@/assets/theme.css'
import '@/assets/main.css'
import App from '@/App.vue'
import { router } from '@/router/index'
import { setUnauthorizedHandler } from '@/services/index'
import { useUserStore } from '@/stores/userStore'
import { i18n } from '@/utils/i18n'

const app = createApp(App).use(createPinia()).use(i18n)

setUnauthorizedHandler(() => {
  useUserStore().logout()
  void router.push({ name: 'login', params: { locale: i18n.global.locale.value } })
})

app.use(router).mount('#app')
