<script setup lang="ts">
import { navGroups, shopNavGroups } from '~/data/homepage'

const ui = useUiStore()
const auth = useAuthStore()
const groups = [...navGroups.filter(g => g.id !== 'magaza'), { id: 'magaza', name: 'Shop', links: [{ label: 'Mağaza', href: '/shop' }, { label: 'Tüm Ürünler', href: '/search' }, ...shopNavGroups.flatMap(g => g.links), { label: 'Seriler', href: '/collection' }] }]
</script>

<template>
  <DrawerPanel :open="ui.overlay === 'menu'" title="Menü" @close="ui.close()">
    <AccordionItem v-for="group in groups" :key="group.id" :title="group.name">
      <NuxtLink v-for="link in group.links" :key="link.href" :to="link.href" class="link" @click="ui.close()">{{ link.label }}</NuxtLink>
    </AccordionItem>
    <button type="button" class="link main" @click="ui.open('search')"><NavIcon name="search" :size="20" /> Ara</button>
    <NuxtLink to="/cart" class="link main" @click="ui.close()"><NavIcon name="cart" :size="20" /> Sepet</NuxtLink>
    <NuxtLink to="/account/favorites" class="link main" @click="ui.close()"><NavIcon name="heart" :size="20" /> Favorilerim</NuxtLink>
    <NuxtLink :to="auth.isLoggedIn ? '/account' : '/auth/login'" class="link main" @click="ui.close()"><NavIcon name="user" :size="20" /> {{ auth.isLoggedIn ? 'Hesabım' : 'Giriş yap' }}</NuxtLink>
  </DrawerPanel>
</template>

<style scoped>
.link { display: flex; gap: 10px; width: 100%; background: none; border: 0; text-align: left; padding: 10px 0; color: inherit; text-decoration: none; } .main { font-weight: 500; padding: 16px 0; }
</style>
