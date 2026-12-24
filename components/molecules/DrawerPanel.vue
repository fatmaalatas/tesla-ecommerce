<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

/** `full`: dar ekranda sayfanın tamamını kaplar; başlık çubuğunu `header` yuvası çizer. */
const props = defineProps<{ open: boolean, title: string, side?: 'left' | 'right', full?: boolean }>()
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
  <dialog ref="dialog" :class="['drawer', side ?? 'right', { full }]" :aria-label="title" @cancel.prevent="emit('close')" @click.self="emit('close')">
    <div v-if="open" class="box">
      <slot name="header"><header><h2>{{ title }}</h2><button type="button" aria-label="Kapat" @click="emit('close')"><NavIcon name="close" /></button></header></slot>
      <div class="body"><slot /></div>
      <footer v-if="$slots.footer"><slot name="footer" /></footer>
    </div>
  </dialog>
</template>

<style scoped>
.drawer { border: 0; height: 100dvh; max-height: none; width: min(430px, 100vw); max-width: none; color: inherit; }
.right { margin: 0 0 0 auto; } .left { margin: 0 auto 0 0; }
.box { height: 100%; display: flex; flex-direction: column; }
dialog::backdrop { background: rgb(10 20 18 / 0.5); }
header { display: flex; justify-content: space-between; align-items: center; padding: 18px 22px; }
h2 { font-size: 19px; } header button { background: none; border: 0; padding: 8px; }
.body { padding: 4px 22px 22px; overflow-y: auto; flex: 1; }
.full .body { padding: 0 12px 24px; }
footer { padding: 18px 22px; border-top: 1px solid var(--color-divider); }
@media (max-width: 900px) { .full { width: 100vw; } }
</style>
