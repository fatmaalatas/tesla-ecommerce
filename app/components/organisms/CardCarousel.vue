<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import type { CarouselSlide } from '~/data/homepage'

const props = defineProps<{
  slides: CarouselSlide[]
}>()

const currentIndex = ref(0)
const failedImages = ref<Record<string, boolean>>({})
const carouselRef = ref<HTMLElement | null>(null)

const handleImageError = (image: string) => {
  failedImages.value[image] = true
}

const trackStyle = computed(() => {
  const total = props.slides.length
  const i = currentIndex.value

  if (total <= 1 || i === 0) {
    return { transform: 'translateX(var(--edge))' }
  }

  if (i === total - 1) {
    return {
      transform: `translateX(calc(100% - var(--card-w) - var(--edge) - ${i} * (var(--card-w) + var(--gap))))`
    }
  }

  return {
    transform: `translateX(calc((100% - var(--card-w)) / 2 - ${i} * (var(--card-w) + var(--gap))))`
  }
})

const nextSlide = () => {
  if (currentIndex.value < props.slides.length - 1) {
    currentIndex.value++
  }
}

const prevSlide = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

const goToSlide = (index: number) => {
  if (index >= 0 && index < props.slides.length) {
    currentIndex.value = index
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'ArrowRight') {
    nextSlide()
  } else if (e.key === 'ArrowLeft') {
    prevSlide()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)

  // SSR sırasında 404 dönen görseller hydration öncesi hata verdiği için mevcut kırık img'leri yakala
  const imgs = carouselRef.value?.querySelectorAll<HTMLImageElement>('img.carousel-image')
  imgs?.forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      const src = img.getAttribute('src')
      if (src) {
        failedImages.value[src] = true
      }
    }
  })
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div ref="carouselRef" class="card-carousel-wrapper">
    <div class="carousel-track-container">
      <div class="carousel-track" :style="trackStyle">
        <article
          v-for="(slide, index) in slides"
          :key="`${slide.title}-${index}`"
          class="carousel-card"
          :class="{ active: index === currentIndex }"
        >
          <img
            v-if="!failedImages[slide.image]"
            :src="slide.image"
            :alt="slide.title"
            class="carousel-image"
            @error="handleImageError(slide.image)"
          />
          <div v-else class="carousel-fallback" />

          <div class="card-overlay">
            <div v-if="slide.tag" class="card-tag">{{ slide.tag }}</div>

            <div class="card-bottom-content">
              <div class="title-subtitle-group">
                <p v-if="slide.subtitle" class="card-subtitle">{{ slide.subtitle }}</p>
                <RoadsterWordmark v-if="slide.useRoadsterWordmark" />
                <h3 v-else class="card-title">{{ slide.title }}</h3>
              </div>

              <div class="card-cta-group">
                <BaseButton variant="primary" :to="slide.primaryCta.href">
                  {{ slide.primaryCta.label }}
                </BaseButton>
                <BaseButton
                  v-if="slide.secondaryCta"
                  variant="secondary"
                  :to="slide.secondaryCta.href"
                >
                  {{ slide.secondaryCta.label }}
                </BaseButton>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>

    <button
      v-if="currentIndex > 0"
      type="button"
      class="carousel-arrow left-arrow"
      aria-label="Önceki slayt"
      @click="prevSlide"
    >
      <NavIcon name="chevron-left" :size="20" />
    </button>
    <button
      v-if="currentIndex < slides.length - 1"
      type="button"
      class="carousel-arrow right-arrow"
      aria-label="Sonraki slayt"
      @click="nextSlide"
    >
      <NavIcon name="chevron-right" :size="20" />
    </button>

    <div class="carousel-dots">
      <button
        v-for="(_, index) in slides"
        :key="index"
        type="button"
        class="carousel-dot"
        :class="{ active: index === currentIndex }"
        :aria-label="`${index + 1}. slayta git`"
        @click="goToSlide(index)"
      />
    </div>
  </div>
</template>

<style scoped>
.card-carousel-wrapper {
  --card-w: 68%;
  --gap: 24px;
  --edge: 48px;
  position: relative;
  width: 100%;
  padding-bottom: 16px;
  overflow: hidden;
  box-sizing: border-box;
}

.carousel-track-container {
  width: 100%;
  overflow: hidden;
  box-sizing: border-box;
}

.carousel-track {
  display: flex;
  gap: var(--gap);
  transition: transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  will-change: transform;
}

.carousel-card {
  flex: 0 0 var(--card-w);
  width: var(--card-w);
  height: 540px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  background-color: #171A20;
  box-sizing: border-box;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.carousel-fallback {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1b2434 0%, #2b3a55 50%, #141820 100%);
}

.card-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: 28px 36px 36px;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.25) 0%,
    transparent 42%,
    rgba(0, 0, 0, 0.72) 100%
  );
  box-sizing: border-box;
  pointer-events: none;
}

.card-overlay > * {
  pointer-events: auto;
}

.card-tag {
  font-size: 16px;
  font-weight: 500;
  color: #ffffff;
  align-self: flex-start;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
}

.card-bottom-content {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  max-width: 580px;
}

.title-subtitle-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.card-subtitle {
  font-size: 16px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
}

.card-title {
  font-size: clamp(28px, 3vw, 42px);
  font-weight: 600;
  color: #ffffff;
  margin: 0;
  line-height: 1.12;
  letter-spacing: -0.01em;
}

.card-cta-group {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.card-cta-group :deep(.base-button) {
  min-width: 165px;
}

.carousel-arrow {
  position: absolute;
  top: 251px;
  width: 38px;
  height: 38px;
  background: rgba(255, 255, 255, 0.88);
  color: #171A20;
  border: none;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: background 0.2s ease, transform 0.2s ease;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.carousel-arrow:hover {
  background: #ffffff;
  transform: scale(1.04);
}

.left-arrow {
  left: 16px;
}

.right-arrow {
  right: 16px;
}

.carousel-dots {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
}

.carousel-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  background-color: #B8B9BC;
  cursor: pointer;
  transition: background-color 0.25s ease;
  padding: 0;
}

.carousel-dot.active {
  background-color: #171A20;
}

@media (max-width: 768px) {
  .card-carousel-wrapper {
    --card-w: 86%;
    --gap: 16px;
    --edge: 20px;
  }

  .carousel-card {
    height: 440px;
  }

  .card-overlay {
    padding: 20px 22px 24px;
  }

  .carousel-arrow {
    top: 201px;
  }

  .card-cta-group {
    width: 100%;
  }

  .card-cta-group :deep(.base-button) {
    flex: 1 1 140px;
    min-width: 0;
  }
}
</style>