<script setup lang="ts">
import type { DesignFeature, DesignMedia } from '~~/types'

/** Seçili sürümün özelliklerini tam ekran, videolu bir pencerede sekme sekme gösterir. */
const props = defineProps<{ open: boolean, title: string, overview: DesignMedia, features: DesignFeature[] }>()
const emit = defineEmits<{ close: [] }>()
const dialog = ref<HTMLDialogElement | null>(null)
const tab = ref<DesignFeature['id'] | null>(null)
const feature = computed(() => props.features.find(f => f.id === tab.value))
const media = computed<DesignMedia>(() => feature.value ?? props.overview)

watch(() => props.open, async (open) => {
  await nextTick()
  tab.value = null
  if (open && !dialog.value?.open) dialog.value?.showModal()
  if (!open) dialog.value?.close()
  document.documentElement.style.overflow = open ? 'hidden' : ''
})
onBeforeUnmount(() => { document.documentElement.style.overflow = '' })
</script>

<template>
  <dialog ref="dialog" class="features-dialog" :aria-label="title" @cancel.prevent="emit('close')" @click.self="emit('close')">
    <div v-if="open" class="sheet">
      <BaseVideo v-if="media.video" :key="media.video" :src="media.video" :poster="media.image" :alt="feature?.label ?? title" class="fill" eager />
      <BaseImage v-else :src="media.image" :alt="feature?.label ?? title" class="fill" eager />
      <header><h2>{{ title }}</h2><button type="button" aria-label="Kapat" @click="emit('close')"><NavIcon name="close" :size="20" /></button></header>
      <div v-if="feature" class="note" role="status"><h3>{{ feature.label }}</h3><ul><li v-for="item in feature.items" :key="item">{{ item }}</li></ul></div>
      <div class="tabs"><button type="button" :aria-pressed="!tab" @click="tab = null">Genel Bakış</button><button v-for="f in features" :key="f.id" type="button" :aria-pressed="f.id === tab" @click="tab = f.id">{{ f.tab }}</button></div>
    </div>
  </dialog>
</template>

<style scoped>
.features-dialog { width: 100vw; max-width: none; height: calc(100dvh - 28px); max-height: none; margin: 28px 0 0; padding: 0; overflow: hidden; border: 0; border-radius: 20px 20px 0 0; background: #171a20; color: #fff; } .features-dialog[open] { animation: rise 0.35s ease; } dialog::backdrop { background: rgb(0 0 0 / 0.3); backdrop-filter: blur(4px); }
@keyframes rise { from { transform: translateY(40px); opacity: 0; } } @media (prefers-reduced-motion: reduce) { .features-dialog[open] { animation: none; } }
.sheet { position: relative; height: 100%; } .fill { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
header { position: absolute; inset: 0 0 auto; display: flex; justify-content: space-between; align-items: center; padding: 36px 40px 48px 56px; background: linear-gradient(rgb(23 26 32 / 0.75), transparent); } h2 { font-size: 40px; font-weight: 500; line-height: 48px; } header button { width: 44px; height: 44px; display: grid; place-items: center; border: 0; border-radius: var(--radius-sm); background: rgb(244 244 244 / 0.94); color: var(--color-night); }
.note { position: absolute; top: 148px; left: 56px; max-width: min(540px, calc(100% - 112px)); padding: 20px 28px 24px; border-radius: 20px; background: rgb(40 40 42 / 0.62); } h3 { font-size: 28px; font-weight: 500; line-height: 36px; } ul { display: grid; gap: 8px; margin-top: 10px; padding-left: 32px; list-style: disc; font-size: 16px; font-weight: 500; line-height: 22px; }
.tabs { position: absolute; bottom: 28px; left: 72px; right: 72px; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; } .tabs button { padding: 13px 28px; border: 0; border-radius: var(--radius-sm); background: rgb(57 60 65 / 0.78); color: #fff; font-size: 16px; font-weight: 500; line-height: 22px; } .tabs button:hover { background: rgb(92 94 98 / 0.9); } .tabs [aria-pressed='true'], .tabs [aria-pressed='true']:hover { background: #fff; color: var(--color-night); }
.fill :deep(button) { bottom: 32px; left: 24px; }
@media (max-width: 760px) { header { padding: 20px 16px 36px 20px; } h2 { font-size: 26px; line-height: 32px; } .note { top: 92px; left: 20px; max-width: calc(100% - 40px); padding: 16px 20px; } h3 { font-size: 20px; line-height: 28px; } ul { padding-left: 22px; font-size: 14px; line-height: 20px; } .tabs { left: 12px; right: 12px; bottom: 16px; gap: 6px; } .tabs button { padding: 9px 12px; font-size: 13px; } .fill :deep(button) { bottom: 116px; left: 16px; } }
</style>
