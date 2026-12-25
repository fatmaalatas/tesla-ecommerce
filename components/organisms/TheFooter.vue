<script setup lang="ts">
import { footerLinks } from '~/data/homepage'

const { isDark, toggle } = useTheme()
</script>

<template>
  <footer class="site-footer">
    <nav aria-label="Alt menü">
      <span>Tesla © 2026</span>
      <NuxtLink v-for="link in footerLinks" :key="link.href" :to="link.href">{{ link.label }}</NuxtLink>
      <ThemeToggle :dark="isDark" @toggle="toggle" />
    </nav>
  </footer>
</template>

<style scoped>
.site-footer { margin-top: auto; padding: 32px 24px; text-align: center; font-size: 12px; line-height: 20px; color: var(--color-muted); }
nav { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 14px; font-weight: 500; }
nav a { color: inherit; text-decoration: none; } nav a:hover { color: var(--color-ink); text-decoration: underline; }
</style>
