<script setup lang="ts">
const { user, logout } = useAuth()
const LINKS = [
  { to: '/account', label: 'Profilim', icon: 'user' }, { to: '/account/orders', label: 'Siparişlerim', icon: 'package' },
  { to: '/account/addresses', label: 'Adreslerim', icon: 'pin' }, { to: '/account/favorites', label: 'Favorilerim', icon: 'heart' },
  { to: '/account/reviews', label: 'Yorumlarım', icon: 'star' },
  { to: '/account/appointments', label: 'Randevularım', icon: 'calendar' }
] as const

async function leave(): Promise<void> {
  if (await logout()) await navigateTo('/')
}
</script>

<template>
  <nav class="account-nav" aria-label="Hesap menüsü">
    <p v-if="user"><strong>{{ user.displayName }}</strong><br><small>{{ user.email }}</small></p>
    <NuxtLink v-for="link in LINKS" :key="link.to" :to="link.to"><NavIcon :name="link.icon" :size="20" />{{ link.label }}</NuxtLink>
    <button type="button" @click="leave"><NavIcon name="logout" :size="20" />Çıkış yap</button>
  </nav>
</template>

<style scoped>
.account-nav { display: grid; gap: 4px; align-content: start; } p { padding: 0 14px 14px; overflow-wrap: anywhere; } small { color: var(--color-muted); }
a, button { display: flex; align-items: center; gap: 12px; padding: 11px 14px; border-radius: var(--radius-sm); color: inherit; text-decoration: none; background: none; border: 0; font-size: 15px; white-space: nowrap; }
a:hover, button:hover { background: var(--color-surface); } .router-link-exact-active { background: var(--color-accent-soft); font-weight: 500; }
@media (max-width: 860px) { .account-nav { display: flex; overflow-x: auto; } p { display: none; } }
</style>
