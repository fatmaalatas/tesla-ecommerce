<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'

const props = withDefaults(defineProps<{ src: string, alt: string, eager?: boolean, fit?: 'cover' | 'contain' }>(), { fit: 'cover' })
const failed = ref(false)
const image = ref<HTMLImageElement | null>(null)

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
    :alt="alt"
    :loading="eager ? 'eager' : 'lazy'"
    class="base-image"
    :style="{ objectFit: fit }"
    @error="failed = true"
  >
</template>

<style scoped>
.base-image { width: 100%; height: 100%; }
</style>
