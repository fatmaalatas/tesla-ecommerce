<script setup lang="ts">
import { navGroups } from '~/data/homepage'

const ui = useUiStore()
const cart = useCartStore()
const auth = useAuthStore()
const route = useRoute()
const active = ref<string | null>(null)
const activeGroup = computed(() => navGroups.find(g => g.id === active.value))

watch(() => route.fullPath, () => {
  active.value = null
  if (ui.overlay === 'menu' || ui.overlay === 'search') ui.close()
})
</script>

<template>
  <header class="site-header" @keydown.esc="active = null" @mouseleave="active = null">
    <div class="bar">
      <VoltaLogo />
      <nav class="desktop" aria-label="Ana menü">
        <button v-for="group in navGroups" :key="group.id" type="button" :aria-expanded="active === group.id" @mouseenter="active = group.id" @click="active = group.id">{{ group.name }}</button>
      </nav>
      <div class="tools">
        <button type="button" aria-label="Ara" @click="ui.open('search')"><NavIcon name="search" /></button>
        <NuxtLink to="/account/favorites" class="wide" aria-label="Favorilerim"><NavIcon name="heart" /></NuxtLink>
        <NuxtLink v-if="auth.isLoggedIn" to="/account" class="wide" aria-label="Hesabım"><NavIcon name="user" /></NuxtLink>
        <button v-else type="button" class="wide" aria-label="Giriş yap" @click="ui.open('login')"><NavIcon name="user" /></button>
        <button type="button" class="cart" :aria-label="`Sepet, ${cart.totalItems} ürün`" @click="ui.open('cart')"><NavIcon name="cart" /><b v-if="cart.totalItems">{{ cart.totalItems }}</b></button>
        <button type="button" class="burger" aria-label="Menüyü aç" @click="ui.open('menu')"><NavIcon name="menu" /></button>
      </div>
    </div>
    <div v-if="activeGroup" class="mega">
      <div class="mega-copy"><h2>{{ activeGroup.name }}</h2><p>{{ activeGroup.intro }}</p></div>
      <ul><li v-for="link in activeGroup.links" :key="link.href"><NuxtLink :to="link.href">{{ link.label }}</NuxtLink></li></ul>
      <div class="mega-art"><BaseImage :src="activeGroup.image" alt="" fit="contain" /></div>
    </div>
  </header>
</template>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 50; background: #fff; border-bottom: 1px solid var(--color-divider); }
.bar { height: var(--nav-height); display: flex; align-items: center; gap: 36px; padding: 0 clamp(16px, 3vw, 40px); }
.desktop { display: flex; gap: 4px; }
.desktop button { background: none; border: 0; padding: 9px 16px; border-radius: 999px; font-size: 15px; font-weight: 500; }
.desktop button[aria-expanded='true'] { background: var(--color-accent-soft); }
.tools { margin-left: auto; display: flex; gap: 2px; }
.tools > * { position: relative; width: 44px; height: 44px; display: grid; place-items: center; background: none; border: 0; border-radius: 50%; color: inherit; }
.tools > *:hover { background: var(--color-surface); }
.cart b { position: absolute; top: 3px; right: 1px; min-width: 19px; height: 19px; padding: 0 5px; border-radius: 10px; background: var(--color-accent); color: #fff; font-size: 11px; line-height: 19px; text-align: center; }
.tools .burger { display: none; }
.mega { position: absolute; inset: 100% 0 auto; display: grid; grid-template-columns: 1fr 1.4fr 1fr; gap: 40px; padding: 32px clamp(16px, 3vw, 40px); background: #fff; box-shadow: 0 24px 40px rgb(0 0 0 / 0.1); }
.mega-copy p { color: var(--color-muted); margin-top: 6px; }
.mega ul { columns: 2; } .mega li { break-inside: avoid; }
.mega li a { display: block; padding: 8px 0; color: inherit; text-decoration: none; font-weight: 500; } .mega li a:hover { color: var(--color-accent-hover); }
.mega-art { height: 150px; }
@media (max-width: 900px) { .desktop, .mega, .tools .wide { display: none; } .tools .burger { display: grid; } }
</style>
