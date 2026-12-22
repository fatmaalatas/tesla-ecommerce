<script setup lang="ts">
import { navGroups } from '~/data/homepage'

const ui = useUiStore()
const auth = useAuthStore()
</script>

<template>
  <DrawerPanel :open="ui.overlay === 'menu'" title="Menü" @close="ui.close()">
    <AccordionItem v-for="group in navGroups" :key="group.id" :title="group.name">
      <NuxtLink v-for="link in group.links" :key="link.href" :to="link.href" class="link" @click="ui.close()">{{ link.label }}</NuxtLink>
    </AccordionItem>
    <NuxtLink to="/account/favorites" class="link main" @click="ui.close()"><NavIcon name="heart" :size="20" /> Favorilerim</NuxtLink>
    <NuxtLink :to="auth.isLoggedIn ? '/account' : '/auth/login'" class="link main" @click="ui.close()"><NavIcon name="user" :size="20" /> {{ auth.isLoggedIn ? 'Hesabım' : 'Giriş yap' }}</NuxtLink>
  </DrawerPanel>
</template>

<style scoped>
.link { display: flex; gap: 10px; padding: 10px 0; color: inherit; text-decoration: none; } .main { font-weight: 600; padding: 16px 0; }
</style>
