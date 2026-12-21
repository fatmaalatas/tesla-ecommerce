<script setup lang="ts">
import { footerLinks } from '~/data/homepage'
</script>

<template>
  <footer class="the-footer">
    <NuxtLink
      v-for="(link, index) in footerLinks"
      :key="index"
      :to="link.href"
      class="footer-link"
    >
      {{ link.label }}
    </NuxtLink>
  </footer>
</template>

<style scoped>
.the-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding: 20px 24px calc(var(--bottom-bar-height, 54px) + 20px);
  font-size: 12px;
  color: var(--color-muted, #5C5E62);
}

.footer-link {
  color: inherit;
  text-decoration: none;
}

.footer-link:hover {
  text-decoration: underline;
}
</style>
