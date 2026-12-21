<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { PromoCard } from '~/data/homepage'

defineProps<{
  cards: PromoCard[]
}>()

const failedImages = ref<Record<string, boolean>>({})
const containerRef = ref<HTMLElement | null>(null)

const handleImageError = (image: string): void => {
  failedImages.value[image] = true
}

onMounted(() => {
  const imgs = containerRef.value?.querySelectorAll<HTMLImageElement>('img.promo-image')
  imgs?.forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      const src = img.getAttribute('src')
      if (src) {
        failedImages.value[src] = true
      }
    }
  })
})
</script>

<template>
  <div ref="containerRef" class="promo-split-container">
    <article v-for="(card, index) in cards" :key="`${card.title}-${index}`" class="promo-card">
      <div class="promo-content">
        <h3 class="promo-title">{{ card.title }}</h3>
        <p class="promo-subtitle">{{ card.description }}</p>
        <BaseButton variant="secondary" :to="card.cta.href" class="promo-btn">
          {{ card.cta.label }}
        </BaseButton>
      </div>
      <div class="promo-image-wrapper">
        <img
          v-if="!failedImages[card.image]"
          :src="card.image"
          :alt="card.title"
          class="promo-image"
          @error="handleImageError(card.image)"
        />
        <div v-else class="promo-image-fallback" aria-hidden="true" />
      </div>
    </article>
  </div>
</template>

<style scoped>
.promo-split-container {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  padding: 0 48px;
  width: 100%;
  box-sizing: border-box;
}

.promo-card {
  display: flex;
  background-color: #F4F4F4;
  border-radius: 8px;
  min-height: 224px;
  overflow: hidden;
}

.promo-content {
  flex: 0 0 62%;
  width: 62%;
  padding: 32px 36px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-sizing: border-box;
}

.promo-title {
  font-size: 28px;
  font-weight: 600;
  color: #171A20;
  margin: 0 0 8px 0;
  line-height: 1.2;
}

.promo-subtitle {
  font-size: 15px;
  color: #5C5E62;
  margin: 0 0 24px 0;
  line-height: 1.4;
}

.promo-btn {
  min-width: 170px;
  align-self: flex-start;
}

.promo-image-wrapper {
  flex: 0 0 38%;
  width: 38%;
  position: relative;
  background-color: #E5E5E5;
}

.promo-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.promo-image-fallback {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #E8E8E8 0%, #D1D5DB 100%);
}

@media (max-width: 960px) {
  .promo-split-container {
    grid-template-columns: 1fr;
    padding: 0 24px;
  }
}
</style>