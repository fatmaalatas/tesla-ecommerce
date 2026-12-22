<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps<{ open: boolean, title: string, wide?: boolean }>()
const emit = defineEmits<{ close: [] }>()
const dialog = ref<HTMLDialogElement | null>(null)

// Yerel <dialog>: odak kilidi, Esc ile kapanma ve arka planın devre dışı kalması tarayıcıdan gelir.
watch(() => props.open, async (open) => {
  await nextTick()
  if (open && !dialog.value?.open) dialog.value?.showModal()
  if (!open) dialog.value?.close()
  if (import.meta.client) document.documentElement.style.overflow = open ? 'hidden' : ''
}, { immediate: import.meta.client, flush: 'post' })
onBeforeUnmount(() => { document.documentElement.style.overflow = '' })
</script>

<template>
  <dialog ref="dialog" :class="['modal', { wide }]" :aria-label="title" @cancel.prevent="emit('close')" @click.self="emit('close')">
    <div v-if="open" class="box">
      <header><h2>{{ title }}</h2><button type="button" aria-label="Kapat" @click="emit('close')"><NavIcon name="close" /></button></header>
      <div class="body"><slot /></div>
      <footer v-if="$slots.footer"><slot name="footer" /></footer>
    </div>
  </dialog>
</template>

<style scoped>
.modal { margin: auto; border: 0; border-radius: var(--radius); width: min(520px, calc(100vw - 24px)); max-height: 90dvh; color: inherit; }
.wide { width: min(860px, calc(100vw - 24px)); }
dialog::backdrop { background: rgb(10 20 18 / 0.5); }
header { display: flex; justify-content: space-between; align-items: center; padding: 18px 22px; }
h2 { font-size: 19px; } header button { background: none; border: 0; padding: 8px; }
.body { padding: 4px 22px 22px; overflow-y: auto; flex: 1; }
footer { padding: 18px 22px; border-top: 1px solid var(--color-divider); }
</style>
