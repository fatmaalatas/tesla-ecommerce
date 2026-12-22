<script setup lang="ts">
import type { StoryStat } from '~~/types'

defineProps<{ items: StoryStat[] }>()
</script>

<template>
  <dl class="stat-row">
    <div v-for="item in items" :key="item.label">
      <dd v-if="item.icon" class="icon"><NavIcon :name="item.icon" :size="56" /></dd>
      <dd v-else>{{ item.value }} <small v-if="item.unit">{{ item.unit }}</small></dd>
      <dt>{{ item.label }}</dt>
    </div>
  </dl>
</template>

<style scoped>
.stat-row { display: flex; justify-content: center; padding: 88px 24px; }
.stat-row div { display: flex; flex-direction: column; padding: 14px clamp(24px, 5.6vw, 80px); border-left: 1px solid var(--story-line); }
.stat-row div:first-child { border: 0; }
dd { color: var(--story-ink); font-size: clamp(40px, 4.45vw, 64px); font-weight: 500; line-height: 1.12; letter-spacing: -0.03em; white-space: nowrap; }
dd.icon { min-height: 1.12em; display: flex; align-items: center; } .icon .nav-icon { stroke-width: 1.3; }
small { font-size: clamp(20px, 1.95vw, 28px); letter-spacing: -0.02em; }
dt { color: var(--story-muted); font-size: clamp(16px, 1.4vw, 20px); line-height: 1.4; font-weight: 500; }
@media (max-width: 760px) { .stat-row { flex-direction: column; padding: 48px 24px; } .stat-row div { padding: 20px 0; border-left: 0; border-top: 1px solid var(--story-line); } }
</style>
