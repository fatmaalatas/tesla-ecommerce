<script setup lang="ts">
import type { IconName } from '~/components/atoms/NavIcon.vue'

/** Dar ekran menüsünün satırı: `to` verilirse bağlantı, verilmezse alt menü açan düğmedir. */
defineProps<{ label: string, to?: string, icon?: IconName, note?: string }>()
defineEmits<{ choose: [] }>()
const NuxtLinkTag = resolveComponent('NuxtLink')
</script>

<template>
  <component :is="to ? NuxtLinkTag : 'button'" :to="to" :type="to ? undefined : 'button'" class="menu-row" @click="$emit('choose')">
    <NavIcon v-if="icon" :name="icon" :size="24" />
    <span>{{ label }}<small v-if="note">{{ note }}</small></span>
    <NavIcon v-if="!to" name="chevron-right" :size="20" class="more" />
  </component>
</template>

<style scoped>
.menu-row { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; margin-bottom: 16px; padding: 8px 16px; border: 0; border-radius: var(--radius-sm); background: none; color: inherit; font-size: 17px; font-weight: 500; line-height: 24px; text-align: left; text-decoration: none; }
.menu-row:hover { background: var(--color-hover); }
small { display: block; color: var(--color-muted); font-size: 14px; font-weight: 400; line-height: 20px; }
.more { margin-left: auto; color: var(--color-muted); }
</style>
