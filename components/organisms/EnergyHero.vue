<script setup lang="ts">
defineProps<{ title: string, subtitle?: string, primary: { label: string, href: string } }>()
</script>

<template>
  <section class="full-hero overlay energy-hero">
    <BaseImage src="/images/stories/powerwall-globe.webp" alt="" eager />
    <div class="copy">
      <h1>{{ title }}</h1>
      <p v-if="subtitle">{{ subtitle }}</p>
      <BaseButton :to="primary.href">{{ primary.label }}</BaseButton>
    </div>
    <!-- Ürün görseli proje için çizildi; üzerinde logo yoktur. -->
    <div class="unit" aria-hidden="true" />
  </section>
</template>

<style scoped>
.energy-hero { position: relative; height: 100svh; min-height: 640px; overflow: hidden; background: #000; color: #fff; text-align: center; }
.energy-hero > .base-image { position: absolute; inset: 0; }
.copy { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; padding: 120px 24px 0; }
h1 { font-size: clamp(44px, 4.45vw, 64px); font-weight: 500; line-height: 1; letter-spacing: -0.007em; } p { margin: 8px 0 24px; font-size: 20px; font-weight: 500; line-height: 28px; letter-spacing: -0.035em; } .copy .base-button { width: 200px; }
.unit { position: absolute; z-index: 1; left: 50%; top: max(372px, 46%); bottom: 0; width: clamp(250px, 21.6vw, 380px); transform: translateX(-50%); border-radius: 7px 7px 0 0; background: linear-gradient(transparent 28%, rgb(0 0 0 / 0.55) 66%, #000 94%), linear-gradient(152deg, #fdfdfd 26%, #ededee 26.300%, #f4f4f5 60%, #e2e2e4); box-shadow: 0 0 6px rgb(255 214 160 / 0.8), 0 0 34px 4px rgb(255 158 52 / 0.62), 0 0 110px 12px rgb(255 138 32 / 0.3); }
.energy-hero::after { content: ''; position: absolute; z-index: 1; inset: auto 0 0; height: 22%; background: linear-gradient(transparent, #000 88%); }
@media (prefers-reduced-motion: no-preference) {
  .energy-hero > .base-image { animation: settle 2.4s cubic-bezier(0.2, 0.7, 0.2, 1) both; } .unit { animation: lift 1.4s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  @keyframes settle { from { transform: scale(1.06); } } @keyframes lift { from { transform: translate(-50%, 70px); opacity: 0; } }
}
</style>
