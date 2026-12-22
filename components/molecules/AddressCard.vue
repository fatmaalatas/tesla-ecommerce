<script setup lang="ts">
import type { Address } from '~~/types'

defineProps<{ address: Address, readonly?: boolean }>()
defineEmits<{ edit: [], remove: [] }>()
</script>

<template>
  <div class="address-card">
    <div class="head"><strong>{{ address.title }}</strong><BaseBadge v-if="address.isDefault" tone="accent">Varsayılan</BaseBadge></div>
    <p>{{ address.fullName }} · {{ address.phone }}</p>
    <p>{{ address.addressLine1 }}, {{ address.state }}/{{ address.city }} {{ address.postalCode }}</p>
    <div v-if="!readonly" class="actions">
      <button type="button" class="text-link" @click.prevent="$emit('edit')">Düzenle</button>
      <button type="button" class="text-link" @click.prevent="$emit('remove')">Sil</button>
    </div>
  </div>
</template>

<style scoped>
.address-card { display: grid; gap: 4px; font-size: 14px; }
.head { display: flex; gap: 10px; align-items: center; font-size: 15px; }
p { color: var(--color-text-secondary); }
</style>
