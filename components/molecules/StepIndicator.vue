<script setup lang="ts">
defineProps<{ steps: string[], current: number }>()
</script>

<template>
  <ol class="steps">
    <li v-for="(step, i) in steps" :key="step" :class="{ done: i < current }" :aria-current="i === current ? 'step' : undefined"><b>{{ i + 1 }}</b>{{ step }}</li>
  </ol>
</template>

<style scoped>
.steps { display: flex; gap: 20px; font-size: 14px; color: var(--color-muted); }
li { display: flex; align-items: center; gap: 8px; }
b { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; background: var(--color-divider); font-size: 13px; }
[aria-current] { color: var(--color-ink); font-weight: 500; } [aria-current] b, .done b { background: var(--color-accent); color: #fff; }
@media (max-width: 480px) { .steps { gap: 10px; font-size: 12px; } }
</style>
