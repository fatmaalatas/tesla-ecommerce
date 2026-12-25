<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { SMALL_IMAGES } from '~/utils/smallImages'

/** `sizes`: görselin ekranda kapladığı genişlik; geç yüklenen görsellerde tarayıcı kendisi ölçer. */
const props = defineProps<{ src: string, alt: string, eager?: boolean, priority?: boolean, sizes?: string }>()
const failed = ref(false)
const image = ref<HTMLImageElement | null>(null)
const srcset = computed(() => {
  const width = SMALL_IMAGES[props.src]
  return width && !failed.value ? `${props.src.replace('.webp', '-small.webp')} 800w, ${props.src} ${width}w` : undefined
})

watch(() => props.src, () => { failed.value = false })
// Sunucudan gelen görsel, hidrasyondan önce hata vermiş olabilir.
onMounted(() => {
  if (image.value?.complete && image.value.naturalWidth === 0) failed.value = true
})
</script>

<template>
  <img
    ref="image"
    :src="failed ? '/images/placeholder.svg' : src"
    :srcset="srcset"
    :sizes="srcset ? sizes ?? (eager ? '100vw' : 'auto, 100vw') : undefined"
    :alt="alt"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : undefined"
    class="base-image"
    @error="failed = true"
  >
</template>

<style scoped>
/* :where → sayfanın verdiği sınıf, stil dosyaları hangi sırayla yüklenirse yüklensin kazanır. */
:where(.base-image) { width: 100%; height: 100%; object-fit: cover; }
</style>
