<script setup lang="ts">
import type { NavGroup } from '~/data/homepage'
import { navGroups, shopNavGroups } from '~/data/homepage'

const ui = useUiStore()
const auth = useAuthStore()
const { inShop } = useShopArea()
const { isDark, toggle } = useTheme()
const openId = ref<string | null>(null)
const groups = computed(() => inShop.value ? shopNavGroups : navGroups)
const group = computed(() => groups.value.find(g => g.id === openId.value))
/** Kartlarda yer alan bağlantılar altta yinelenmez. */
const rows = computed(() => {
  const inCards = new Set(group.value?.cards?.flatMap(c => c.links?.map(l => l.href) ?? []))
  return group.value?.links.filter(l => !inCards.has(l.href)) ?? []
})
const isPlain = (item: NavGroup): boolean => Boolean(item.href)

// Menü her açılışta ilk düzeyden başlar.
watch(() => ui.overlay, () => { openId.value = null })
</script>

<template>
  <DrawerPanel full :open="ui.overlay === 'menu'" title="Menü" @close="ui.close()">
    <template #header>
      <div class="top">
        <button v-if="group" type="button" aria-label="Geri" @click="openId = null"><NavIcon name="chevron-left" :size="24" /></button><i v-else />
        <h2 v-if="group">{{ group.name }}</h2><i v-else />
        <button type="button" aria-label="Kapat" @click="ui.close()"><NavIcon name="close" :size="24" /></button>
      </div>
    </template>

    <nav v-if="group" class="level" :aria-label="group.name">
      <ul v-if="group.cards" class="cards">
        <li v-for="card in group.cards" :key="card.label">
          <NuxtLink :to="card.links?.[0]?.href ?? '/'" tabindex="-1" aria-hidden="true" @click="ui.close()"><BaseImage :src="card.image" alt="" /></NuxtLink>
          <strong>{{ card.label }}</strong>
          <span><NuxtLink v-for="link in card.links" :key="link.href" :to="link.href" :aria-label="`${card.label}: ${link.label}`" @click="ui.close()">{{ link.label }}</NuxtLink></span>
        </li>
      </ul>
      <MenuRow v-for="link in rows" :key="link.href" :label="link.label" :to="link.href" @choose="ui.close()" />
    </nav>

    <nav v-else class="level" aria-label="Menü">
      <template v-for="item in groups" :key="item.id">
        <MenuRow v-if="isPlain(item)" :label="item.name" :to="item.href" @choose="ui.close()" />
        <MenuRow v-else :label="item.name" @choose="openId = item.id" />
      </template>
      <template v-if="inShop">
        <MenuRow label="Tüm Ürünler" to="/search" @choose="ui.close()" />
        <MenuRow label="Seriler" to="/collection" @choose="ui.close()" />
        <MenuRow label="Tesla Ana Sayfa" to="/" @choose="ui.close()" />
      </template>
      <MenuRow label="Destek" to="/support" @choose="ui.close()" />
      <MenuRow label="Türkiye" note="Türkçe" icon="globe" @choose="ui.open('region')" />
      <MenuRow :label="isDark ? 'Açık Tema' : 'Karanlık Tema'" :icon="isDark ? 'sun' : 'moon'" @choose="toggle()" />
      <MenuRow v-if="inShop" label="Favorilerim" icon="heart" to="/account/favorites" @choose="ui.close()" />
      <MenuRow label="Hesap" icon="account" :to="auth.isLoggedIn ? '/account' : '/auth/login'" @choose="ui.close()" />
    </nav>
  </DrawerPanel>
</template>

<style scoped>
.top { display: grid; grid-template-columns: 40px 1fr 40px; align-items: center; min-height: 56px; padding: 8px 12px; } .top h2 { font-size: 14px; line-height: 20px; text-align: center; }
.top button { display: grid; place-items: center; width: 40px; height: 40px; border: 0; border-radius: var(--radius-sm); background: none; color: inherit; } .top button:hover { background: var(--color-hover); }
.level { padding-top: 8px; }
.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px 16px; margin: 0 16px 24px; padding-bottom: 32px; border-bottom: 1px solid var(--color-divider); text-align: center; }
.cards .base-image { height: auto; max-width: 184px; margin: 0 auto 8px; aspect-ratio: 210 / 118; } .cards strong { display: block; font-size: 17px; font-weight: 500; line-height: 22px; }
.cards span { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 12px; margin-top: 4px; font-size: 14px; line-height: 20px; } .cards span a { color: var(--color-muted); text-underline-offset: 4px; }
@media (max-width: 520px) { .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } .cards strong { font-size: 15px; } }
</style>
