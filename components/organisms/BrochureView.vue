<script setup lang="ts">
import type { BrochurePage } from '~~/types'

/** Kapak, anlatım bölümleri, form ve kapanış görselinden oluşan tanıtım sayfası. */
defineProps<{ page: BrochurePage }>()
</script>

<template>
  <div :class="['brochure-view', { compact: page.compact }]">
    <VideoHero :large="!page.compact" :title="page.title" :subtitle="page.subtitle" :image="page.image" :video="page.video" :facts="page.facts">
      <BaseButton v-for="(action, i) in page.actions" :key="action.label" :to="action.href" :variant="i ? 'secondary' : 'primary'">{{ action.label }}</BaseButton>
    </VideoHero>
    <ModelStory :blocks="page.blocks" theme="light" />
    <LeadForm v-if="page.form" v-bind="page.form" :large="!page.compact" />
    <slot />
    <section v-if="page.closing" class="closing">
      <BaseImage :src="page.closing.image" alt="" />
      <div><h2>{{ page.closing.title }}</h2><p v-if="page.closing.text">{{ page.closing.text }}</p><span><BaseButton v-for="(action, i) in page.closing.actions" :key="action.label" :to="action.href" :variant="i ? 'secondary' : 'primary'">{{ action.label }}</BaseButton></span></div>
    </section>
    <div v-else class="end" />
  </div>
</template>

<style scoped>
.closing { position: relative; height: 88svh; min-height: 480px; margin-top: 128px; overflow: hidden; color: #fff; text-align: center; background: var(--color-night); } .closing > .base-image { position: absolute; inset: 0; } .closing::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(0 0 0 / 0.55), transparent 60%); }
.closing > div { position: relative; z-index: 1; padding: 88px 24px 0; } h2 { font-size: clamp(36px, 4.45vw, 64px); font-weight: 500; line-height: 1.12; letter-spacing: -0.01em; } .compact h2 { font-size: clamp(28px, 2.37vw, 34px); line-height: 1.3; } p { margin-top: 8px; font-size: 17px; } span { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; margin-top: 24px; } span .base-button { width: 264px; max-width: 100%; border-color: transparent; }
.compact.brochure-view.brochure-view :deep(.model-story h2) { font-size: clamp(24px, 1.95vw, 28px); line-height: 36px; letter-spacing: 0; } .compact.brochure-view :deep(.model-story h3) { font-size: 17px; line-height: 24px; letter-spacing: 0; } .compact.brochure-view :deep(.model-story .lead), .compact.brochure-view :deep(.model-story .columns p), .compact.brochure-view.brochure-view :deep(.model-story .two.large p) { font-size: 17px; line-height: 24px; }
.end { height: 96px; } @media (max-width: 860px) { .closing { margin-top: 80px; } }
</style>
