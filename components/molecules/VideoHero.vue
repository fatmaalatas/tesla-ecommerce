<script setup lang="ts">
import type { StoryStat } from '~~/types'

/** Tam ekran kapak: üstte başlık, altta düğmeler. Üst menü görselin üzerinde saydam durur. */
withDefaults(defineProps<{ title: string, subtitle?: string, image: string, video?: string, alt?: string, facts?: StoryStat[], large?: boolean }>(), { subtitle: undefined, video: undefined, alt: '', facts: () => [] })
</script>

<template>
  <section :class="['full-hero', 'overlay', 'video-hero', { large }]">
    <BaseVideo v-if="video" :src="video" :poster="image" :alt="alt" eager class="media" />
    <BaseImage v-else :src="image" :alt="alt" eager class="media" />
    <div class="head"><h1>{{ title }}</h1><p v-if="subtitle">{{ subtitle }}</p></div>
    <div class="foot">
      <div v-if="$slots.default" class="buttons"><slot /></div>
      <dl v-if="facts.length"><div v-for="fact in facts" :key="fact.label"><dd>{{ fact.value }}</dd><dt>{{ fact.label }}</dt></div></dl>
    </div>
  </section>
</template>

<style scoped>
.video-hero { position: relative; height: 100svh; min-height: 540px; display: flex; flex-direction: column; justify-content: space-between; align-items: center; padding: 144px 24px 82px; overflow: hidden; color: #fff; text-align: center; background: var(--color-night); }
.media { position: absolute; inset: 0; } .video-hero::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(rgb(0 0 0 / 0.6), transparent 44%, transparent 66%, rgb(0 0 0 / 0.5)); }
.head, .foot { position: relative; z-index: 1; } .foot { width: 100%; }
h1 { font-size: clamp(32px, 2.8vw, 40px); font-weight: 500; line-height: 48px; } .large h1 { font-size: clamp(40px, 4.45vw, 64px); line-height: 1.12; }
p { font-size: 14px; font-weight: 500; line-height: 20px; } .large p { margin-top: 8px; font-size: clamp(17px, 1.4vw, 20px); line-height: 28px; }
.buttons { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; } .buttons :deep(.base-button) { width: 264px; max-width: 100%; } .buttons :deep(.outline) { border: 2px solid #fff; background: transparent; color: #fff; } .buttons :deep(.outline:hover) { background: #fff; color: var(--color-night); }
dl { display: flex; justify-content: center; gap: clamp(20px, 5.6vw, 80px); margin-top: 32px; } dd { font-size: clamp(20px, 2.36vw, 34px); font-weight: 500; line-height: 1.3; } dt { font-size: 14px; line-height: 20px; }
@media (max-width: 860px) { .video-hero { padding: 96px 20px 48px; } .video-hero :deep(.media button) { inset: 72px 16px auto auto; } dt { font-size: 12px; line-height: 16px; } }
</style>
