<script setup lang="ts">
import { ref } from 'vue'
import type { HeroData } from '~/data/homepage'

defineProps<{
  data: HeroData
}>()

const imageError = ref(false)
</script>

<template>
  <div class="hero-banner">
    <img
      v-show="!imageError"
      :src="data.image"
      :alt="data.title"
      class="hero-image"
      @error="imageError = true"
    />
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
  </div>
</template>

<style scoped>
.hero-banner {
  width: 100%;
  height: calc(100vh - var(--nav-height, 56px) - var(--bottom-bar-height, 54px));
  min-height: 540px;
  max-height: 760px;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #0a192f 0%, #1e3a8a 50%, #0f172a 100%);
}

.hero-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 1;
}

.hero-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding-top: 52px;
  padding-bottom: 48px;
  box-sizing: border-box;
  z-index: 2;
  pointer-events: none;
}

.hero-content > * {
  pointer-events: auto;
}

.hero-title {
  font-size: 54px;
  font-weight: 500;
  color: #ffffff;
  text-align: center;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  margin: 0;
  padding: 0 24px;
}

.cta-group {
  display: flex;
  gap: 24px;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 0 24px;
}

.cta-group :deep(.base-button) {
  min-width: 200px;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 36px;
  }
  
  .cta-group {
    flex-direction: column;
    gap: 16px;
  }

  .cta-group :deep(.base-button) {
    width: 100%;
    min-width: unset;
  }
}
</style>
