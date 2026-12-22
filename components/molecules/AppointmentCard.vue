<script setup lang="ts">
import type { Appointment } from '~~/types'
import { formatDate } from '~/utils/format'

defineProps<{ appointment: Appointment }>()
defineEmits<{ cancel: [] }>()
</script>

<template>
  <article class="panel appointment">
    <div class="head"><h2>{{ appointment.vehicleName }} test sürüşü</h2><span>{{ appointment.code }}</span></div>
    <p class="time">{{ formatDate(appointment.date) }}, {{ appointment.time }}</p>
    <p>{{ appointment.storeName }} · {{ appointment.storeAddress }}</p>
    <p>{{ appointment.fullName }} · {{ appointment.phone }}</p>
    <button type="button" class="text-link" @click="$emit('cancel')">Randevuyu iptal et</button>
  </article>
</template>

<style scoped>
.appointment { display: grid; gap: 6px; justify-items: start; font-size: 14px; }
.head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 16px; width: 100%; } .head span { color: var(--color-muted); }
h2 { font-size: 17px; font-weight: 500; } p { color: var(--color-text-secondary); } .time { color: var(--color-ink); font-weight: 500; }
</style>
