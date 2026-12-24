<script setup lang="ts">
import type { ServicePartner } from '~~/types'

const KINDS: Record<ServicePartner['kind'], string> = { 'body-center': 'Tesla Kaporta Onarım Merkezi', 'body-shop': 'Tesla Onaylı Tamirhane', 'installer': 'Sertifikalı Kurulum Uzmanı' }
defineProps<{ partner: ServicePartner, selected?: boolean }>()
defineEmits<{ select: [] }>()
</script>

<template>
  <button type="button" :class="['partner-card', { selected }]" :aria-pressed="selected" @click="$emit('select')">
    <strong>{{ partner.name }}</strong><span class="kind">{{ KINDS[partner.kind] }}</span><span>{{ partner.address }}</span><span>{{ partner.services.join(' · ') }}</span>
  </button>
</template>

<style scoped>
.partner-card { display: grid; gap: 2px; width: 100%; padding: 20px 16px; border: 0; border-bottom: 1px solid var(--color-divider); background: none; color: var(--color-muted); font-size: 14px; line-height: 20px; text-align: left; } .partner-card:hover, .selected { background: var(--color-surface); }
strong { color: var(--color-ink); font-size: 17px; font-weight: 500; line-height: 24px; } .kind { color: var(--color-accent-hover); font-weight: 500; }
</style>
