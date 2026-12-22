<template>
  <div class="text-center">
    <h1 class="text-2xl font-semibold">{{ $t('not_found') }}</h1>
    <p class="mt-2 text-muted">{{ $t('not_found_text') }}</p>
    <RouterLink
      class="mt-6 inline-block rounded-card bg-brand px-4 py-2 font-medium text-brand-contrast"
      :to="{ name: 'dashboard', params: { locale: $route.params.locale } }"
    >
      {{ $t('back_home') }}
    </RouterLink>
  </div>
</template>
