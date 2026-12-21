<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { CarouselSlide } from '~/data/homepage'

const props = defineProps<{
  slides: CarouselSlide[]
}>()

const currentIndex = ref(0)
const failedImages = ref<Record<string, boolean>>({})

const handleImageError = (image: string) => {
  failedImages.value[image] = true
}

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
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="card-carousel-wrapper">
    <div
      class="carousel-track-container"
      :class="{
        'align-left': currentIndex === 0,
        'align-center': currentIndex > 0 && currentIndex < slides.length - 1,
        'align-right': currentIndex === slides.length - 1
      }"
    >
      <div
        class="carousel-track"
        :style="{ transform: `translateX(calc(-${currentIndex} * (68% + 24px)))` }"
      >
        <div
          v-for="(slide, index) in slides"
          :key="index"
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
        </div>
      </div>
    </div>

    <button
      v-if="currentIndex > 0"
      class="carousel-arrow left-arrow"
      @click="prevSlide"
      aria-label="Previous Slide"
    >
      <NavIcon name="chevron-left" :size="20" />
    </button>
    <button
      v-if="currentIndex < slides.length - 1"
      class="carousel-arrow right-arrow"
      @click="nextSlide"
      aria-label="Next Slide"
    >
      <NavIcon name="chevron-right" :size="20" />
    </button>

    <div class="carousel-dots">
      <button
        v-for="(_, index) in slides"
        :key="index"
        class="carousel-dot"
        :class="{ active: index === currentIndex }"
        @click="goToSlide(index)"
        :aria-label="`Go to slide ${index + 1}`"
      />
    </div>
  </div>
</template>

<style scoped>
.card-carousel-wrapper {
  position: relative;
  width: 100%;
  padding-bottom: 40px;
  overflow: hidden;
  box-sizing: border-box;
}

.carousel-track-container {
  width: 100%;
  overflow: hidden;
  box-sizing: border-box;
}

.carousel-track-container.align-left {
  padding-left: 48px;
}

.carousel-track-container.align-right {
  padding-right: 48px;
}

.carousel-track {
  display: flex;
  gap: 24px;
  transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  will-change: transform;
}

.carousel-card {
  flex: 0 0 68%;
  width: 68%;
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
  background: linear-gradient(135deg, #0a192f 0%, #1e3a8a 50%, #0f172a 100%);
}

.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 48px;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.2) 0%,
    transparent 40%,
    rgba(0, 0, 0, 0.6) 100%
  );
  box-sizing: border-box;
  pointer-events: none;
}

.card-overlay > * {
  pointer-events: auto;
}

.card-tag {
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  background: rgba(0, 0, 0, 0.4);
  padding: 6px 12px;
  border-radius: 4px;
  align-self: flex-start;
  backdrop-filter: blur(4px);
}

.card-bottom-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  width: 100%;
}

.title-subtitle-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card-subtitle {
  font-size: 16px;
  color: #B8B9BC;
  margin: 0;
}

.card-title {
  font-size: 44px;
  font-weight: 500;
  color: #ffffff;
  margin: 0;
  line-height: 1.1;
}

.card-cta-group {
  display: flex;
  gap: 16px;
  align-items: center;
}

.card-cta-group :deep(.base-button) {
  min-width: 165px;
}

.carousel-arrow {
  position: absolute;
  top: calc(50% - 20px);
  width: 38px;
  height: 38px;
  background: rgba(255, 255, 255, 0.88);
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
  background: rgba(255, 255, 255, 1);
  transform: scale(1.05);
}

.left-arrow {
  left: 12px;
}

.right-arrow {
  right: 12px;
}

.carousel-dots {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-top: 24px;
}

.carousel-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  background-color: #B8B9BC;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
  padding: 0;
}

.carousel-dot.active {
  background-color: #171A20;
}

@media (max-width: 768px) {
  .carousel-card {
    height: 420px;
    flex: 0 0 85%;
    width: 85%;
  }

  .carousel-track-container.align-left,
  .carousel-track-container.align-right {
    padding-left: 24px;
    padding-right: 24px;
  }

  .card-overlay {
    padding: 24px;
  }

  .card-bottom-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }

  .card-title {
    font-size: 32px;
  }

  .card-cta-group {
    width: 100%;
    flex-direction: column;
  }

  .card-cta-group :deep(.base-button) {
    width: 100%;
    min-width: unset;
  }
}
</style>