<script setup lang="ts">
import { navGroups, shopNavGroups } from '~/data/homepage'

const ui = useUiStore()
const cart = useCartStore()
const auth = useAuthStore()
const route = useRoute()
const active = ref<string | null>(null)
const scrolled = ref(false)
const { inShop } = useShopArea()
const groups = computed(() => (inShop.value ? shopNavGroups : navGroups).filter(g => !g.menuOnly))
const activeGroup = computed(() => groups.value.find(g => g.id === active.value))
const extraLinks = computed(() => {
  const inCards = new Set(activeGroup.value?.cards?.flatMap(c => c.links?.map(l => l.href) ?? []))
  if (activeGroup.value?.columns || activeGroup.value?.href) return []
  return activeGroup.value?.links.filter(l => !inCards.has(l.href)) ?? []
})

const onScroll = (): void => { scrolled.value = window.scrollY > 8 }
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

watch(() => route.fullPath, () => {
  active.value = null
  if (ui.overlay === 'menu' || ui.overlay === 'search') ui.close()
})
</script>

<template>
  <header class="site-header" :class="[{ 'in-shop': inShop }, { solid: scrolled || activeGroup }]" @keydown.esc="active = null" @mouseleave="active = null">
    <div class="bar">
      <div class="brand"><TeslaLogo /><NuxtLink v-if="inShop" to="/shop" class="shop">Mağaza</NuxtLink></div>
      <nav class="desktop" aria-label="Ana menü">
        <template v-for="group in groups" :key="group.id">
          <NuxtLink v-if="group.href" :to="group.href" :class="{ open: active === group.id }" @mouseenter="active = group.id" @focus="active = group.id" @click="active = null">{{ group.name }}</NuxtLink>
          <button v-else type="button" :aria-expanded="active === group.id" @mouseenter="active = group.id" @click="active = group.id">{{ group.name }}</button>
        </template>
      </nav>
      <div class="tools">
        <button v-if="inShop" type="button" aria-label="Ara" @click="ui.open('search')"><NavIcon name="search" :size="24" /></button>
        <!-- Araç sayfalarında sepet yalnızca doluyken görünür. -->
        <button v-if="inShop || cart.totalItems" type="button" class="cart" :aria-label="`Sepet, ${cart.totalItems} ürün`" @click="ui.open('cart')"><NavIcon name="cart" :size="24" /><b v-if="cart.totalItems">{{ cart.totalItems }}</b></button>
        <NuxtLink to="/support" class="wide" aria-label="Destek" title="Destek"><NavIcon name="help" :size="24" /></NuxtLink>
        <button type="button" class="wide" aria-label="Bölge ve Dil" title="Bölge ve Dil" @click="ui.open('region')"><NavIcon name="globe" :size="24" /></button>
        <NuxtLink v-if="auth.isLoggedIn" to="/account" class="wide" aria-label="Hesabım" title="Hesabım"><NavIcon name="account" :size="24" /></NuxtLink>
        <button v-else type="button" class="wide" aria-label="Giriş yap" title="Hesap" @click="ui.open('login')"><NavIcon name="account" :size="24" /></button>
        <button type="button" class="burger" @click="ui.open('menu')">Menü</button>
      </div>
    </div>
    <div v-if="activeGroup" class="veil" @mouseenter="active = null" />
    <div v-if="activeGroup" class="mega">
      <ul v-if="activeGroup.cards" :class="['cards', activeGroup.id, { small: activeGroup.href }]">
        <li v-for="card in activeGroup.cards" :key="card.label">
          <NuxtLink v-if="card.href" :to="card.href" class="whole"><span class="art"><BaseImage :src="card.image" alt="" /></span><strong>{{ card.label }}</strong></NuxtLink>
          <template v-else><NuxtLink :to="card.links?.[0]?.href ?? '/'" class="art" tabindex="-1" aria-hidden="true"><BaseImage :src="card.image" alt="" /></NuxtLink><strong>{{ card.label }}</strong></template>
          <div v-if="card.links" class="card-links"><NuxtLink v-for="link in card.links" :key="link.href" :to="link.href" :aria-label="`${card.label}: ${link.label}`">{{ link.label }}</NuxtLink></div>
        </li>
      </ul>
      <div v-if="activeGroup.columns" class="columns"><ul v-for="column in activeGroup.columns.filter(c => !c.menuOnly)" :key="column.label"><li><NuxtLink v-if="column.href" :to="column.href">{{ column.label }}</NuxtLink><span v-else>{{ column.label }}</span></li><li v-for="link in column.links" :key="link.href"><NuxtLink :to="link.href">{{ link.label }}</NuxtLink></li></ul></div>
      <ul v-else-if="extraLinks.length" :class="['extra', { alone: !activeGroup.cards }]"><li v-for="link in extraLinks" :key="link.href"><NuxtLink :to="link.href">{{ link.label }}</NuxtLink></li></ul>
    </div>
  </header>
</template>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 50; background: var(--color-white); transition: background-color var(--transition-smooth), color var(--transition-smooth); }
.bar { height: var(--nav-height); display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; padding: 0 clamp(16px, 4vw, 48px); }
.brand { display: flex; align-items: center; gap: 24px; }
.shop { position: relative; color: inherit; text-decoration: none; font-weight: 500; font-size: 14px; padding-left: 30px; line-height: 20px; } .shop::before { content: ''; position: absolute; top: 0; left: 0; width: 1.5px; height: 20px; background: currentColor; }
.desktop { display: flex; }
.desktop button, .desktop a { background: none; color: inherit; text-decoration: none; border: 0; padding: 6px 16px; border-radius: var(--radius-sm); font-size: 14px; line-height: 20px; font-weight: 500; transition: background-color var(--transition-smooth); }
.desktop button:hover, .desktop a:hover, .desktop button[aria-expanded='true'], .desktop a.open { background: var(--color-hover); }
.tools { grid-column: 3; justify-self: end; display: flex; gap: 4px; }
.tools > * { position: relative; min-width: 32px; height: 32px; display: grid; place-items: center; background: none; border: 0; border-radius: var(--radius-sm); color: inherit; }
.tools > *:hover { background: var(--color-hover); }
.cart b { position: absolute; top: -5px; right: -7px; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: var(--color-accent); color: #fff; font-size: 11px; line-height: 18px; text-align: center; }
.tools .burger { display: none; padding: 0 12px; font-weight: 500; font-size: 14px; }
/* Menü açıkken arkadaki sayfa Tesla'daki gibi bulanıklaşır. */
.veil { position: fixed; inset: var(--nav-height) 0 0; z-index: -1; background: rgb(128 128 128 / 0.42); backdrop-filter: blur(8px); }
.mega { position: absolute; inset: 100% 0 auto; min-height: 260px; display: flex; justify-content: center; gap: 47px; padding: 64px clamp(16px, 3.6vw, 48px) 56px; background: var(--color-white); }
.cards { flex: 0 1 860px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 28px; text-align: center; }
.cards.sarj { flex: 0 1 662px; grid-template-columns: repeat(3, minmax(0, 210px)); gap: 24px 16px; } .cards.enerji { flex: 0 1 465px; grid-template-columns: repeat(2, minmax(0, 220px)); gap: 25px; }
.art { display: block; aspect-ratio: 210 / 118; max-width: 230px; margin: 0 auto 8px; border-radius: var(--radius-sm); overflow: hidden; } .cards strong { display: block; font-weight: 500; font-size: 17px; line-height: 20px; }
.cards.small { flex: 0 0 auto; grid-template-columns: repeat(2, 181px); gap: 16px; } .small .art { width: 181px; } .whole { display: block; color: inherit; text-decoration: none; } .whole:hover strong { text-decoration: underline; text-underline-offset: 4px; }
.card-links { display: flex; justify-content: center; gap: 16px; margin-top: 6px; font-size: 14px; line-height: 20px; }
.card-links a { color: var(--color-muted); text-underline-offset: 4px; } .card-links a:hover { color: var(--color-ink); }
.extra { flex: 0 0 220px; border-left: 1px solid var(--color-divider); padding-left: 40px; }
.extra a { display: block; padding: 9px 0; color: inherit; text-decoration: none; font-weight: 500; font-size: 14px; } .extra a:hover { text-decoration: underline; text-underline-offset: 4px; }
.extra.alone { flex: 0 1 620px; columns: 2; border: 0; padding: 0; }
.columns { display: flex; justify-content: center; gap: clamp(28px, 4.4vw, 64px); font-size: 14px; line-height: 20px; } .columns a { display: block; padding: 6px 0; color: var(--color-muted); text-decoration: none; } .columns a:hover { color: var(--color-ink); text-decoration: underline; text-underline-offset: 4px; } .columns li:first-child span { display: block; padding: 6px 0 14px; color: var(--color-muted); } .columns li:first-child span, .columns ul:has(li:first-child > span) a { font-weight: 500; } .columns ul:has(li:first-child > span) a { color: var(--color-ink); } .columns li:first-child a { color: var(--color-ink); font-weight: 500; font-size: 17px; }
/* Mağazada Tesla'daki gibi yalnızca arama, sepet ve menü görünür; hesap ve favoriler menünün içindedir. */
.in-shop .tools { gap: 6px; } .in-shop .tools .wide { display: none; } .in-shop .tools .burger { display: grid; }
.in-shop .mega { justify-content: flex-start; padding: 48px 100px 40px; } .in-shop .columns { justify-content: flex-start; gap: 24px; width: 100%; } .in-shop .columns ul { flex: 0 1 221px; }
.in-shop .columns li:first-child a { margin-bottom: 25px; padding: 0 0 5px; border-bottom: 4px solid var(--color-divider); font-size: 16px; line-height: 20px; text-decoration: none; } .in-shop .columns li:first-child a:hover { border-color: var(--color-ink); }
@media (max-width: 900px) { .bar { grid-template-columns: 1fr auto; } .tools { grid-column: 2; } .desktop, .mega, .tools .wide { display: none; } .tools .burger { display: grid; } }
</style>
