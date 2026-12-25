<script lang="ts">
const PATHS = {
  'globe': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18M4 9h16M4 15h16',
  'help': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.7M12 17h.01',
  'account': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6.5 18.8c.7-2.2 2.8-3.3 5.5-3.3s4.8 1.1 5.5 3.3',
  'user': 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6',
  'chevron-left': 'M15 18l-6-6 6-6',
  'chevron-right': 'M9 18l6-6-6-6',
  'chevron-down': 'M6 9l6 6 6-6',
  'steering-wheel': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 14v7M3.5 10.5l6.5 1M20.500 10.500l-6.500 1',
  'search': 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  'close': 'M18 6L6 18M6 6l12 12',
  'menu': 'M4 7h16M4 12h16M4 17h10',
  'heart': 'M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11z',
  'cart': 'M2.500 4h3l1.200 12h12.800M6 7.500h15l-1.500 5.500H6.500M8.500 18.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM17.500 18.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
  'plus': 'M12 5v14M5 12h14',
  'minus': 'M5 12h14',
  'trash': 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  'filter': 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
  'check': 'M5 12.500l4.500 4.500L19 7.500',
  'edit': 'M5 19l1-4L16 5l3 3L9 18z',
  'eye': 'M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  'package': 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
  'pin': 'M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  'star': 'M12 4l2.400 5 5.600.7-4.100 3.800 1 5.500-4.900-2.700L7.100 19l1-5.500L4 9.700 9.600 9z',
  'calendar': 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4',
  'logout': 'M14 4H5v16h9M10 12h10M17 9l3 3-3 3',
  'car-crash': 'M4 18v-3.500l2-5h12l2 5V18M4 14.500h16M7 18v1.500M17 18v1.500M12 2.500v3M6.500 3.500l1.500 2.500M17.500 3.500L16 6',
  'moon': 'M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z',
  'sun': 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400',
  'building': 'M5 21V3h10v18M15 9h4v12M3 21h18M8.500 7h3M8.500 11h3M8.500 15h3'
} as const

export type IconName = keyof typeof PATHS
</script>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{ name: IconName, size?: number, filled?: boolean }>(), { size: 22 })
const path = computed(() => PATHS[props.name])
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    stroke="currentColor"
    stroke-width="1.7"
    :fill="filled ? 'currentColor' : 'none'"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="nav-icon"
    aria-hidden="true"
  >
    <path :d="path" />
  </svg>
</template>

<style scoped>
.nav-icon { display: inline-block; vertical-align: middle; flex-shrink: 0; }
</style>
