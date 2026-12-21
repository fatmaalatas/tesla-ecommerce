<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { HeroData } from '~/data/homepage'

defineProps<{
  data: HeroData
}>()

const imageError = ref<boolean>(false)
const heroImgRef = ref<HTMLImageElement | null>(null)

onMounted(() => {
  const img = heroImgRef.value
  if (img && img.complete && img.naturalWidth === 0) {
    imageError.value = true
  }
})
</script>

<template>
  <section class="hero-banner">
    <img
      v-if="!imageError"
      ref="heroImgRef"
      :src="data.image"
      :alt="data.title"
      class="hero-image"
      @error="imageError = true"
    />
    <div class="hero-scrim" aria-hidden="true" />
    <div class="hero-content">
      <h1 class="hero-title">{{ data.title }}</h1>
      <div class="cta-group">
        <BaseButton variant="primary" :to="data.primaryCta.href">
          {{ data.primaryCta.label }}
        </BaseButton>
        <BaseButton
          v-if="data.secondaryCta"
          variant="secondary"
          :to="data.secondaryCta.href"
        >
          {{ data.secondaryCta.label }}
        </BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-banner {
  width: 100%;
  height: calc(100vh - var(--nav-height, 56px) - var(--bottom-bar-height, 54px));
  min-height: 540px;
  max-height: 760px;
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #3c6ea8 0%, #1d3557 55%, #111827 100%);
}

.hero-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  z-index: 1;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  z-index: 2;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.28) 0%,
    rgba(0, 0, 0, 0.08) 38%,
    rgba(0, 0, 0, 0.12) 100%
  );
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 3;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 20px;
  padding: 52px 24px 0;
  box-sizing: border-box;
}

.hero-title {
  font-size: clamp(38px, 4.5vw, 56px);
  font-weight: 500;
  color: #ffffff;
  text-align: center;
  letter-spacing: -0.02em;
  line-height: 1.1;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
  margin: 0;
}

.cta-group {
  display: flex;
  gap: 16px;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

.cta-group :deep(.base-button) {
  min-width: 200px;
}

@media (max-width: 640px) {
  .hero-content {
    padding-top: 36px;
  }

  .cta-group {
    width: 100%;
    flex-direction: column;
    gap: 12px;
  }

  .cta-group :deep(.base-button) {
    width: 100%;
    max-width: 320px;
    min-width: 0;
  }
}
</style>