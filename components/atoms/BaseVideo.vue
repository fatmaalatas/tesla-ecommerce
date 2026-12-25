<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

/** Sessiz, döngülü tanıtım videosu: yalnızca ekrandayken yüklenir ve oynar. */
const props = defineProps<{ src: string, poster: string, alt?: string, eager?: boolean, paused?: boolean }>()
const root = ref<HTMLElement | null>(null)
const video = ref<HTMLVideoElement | null>(null)
const started = ref(false)
const playing = ref(false)
/** Kullanıcı durdurduysa ya da hareketi azaltmayı seçtiyse kendiliğinden başlamaz. */
const wanted = ref(true)
const visible = ref(false)
let observer: IntersectionObserver | undefined

async function sync(): Promise<void> {
  const el = video.value
  if (!el) return
  if (!visible.value || !wanted.value || props.paused) return el.pause()
  // Dosya ancak video ekrana yaklaşınca istenir.
  if (!el.src) el.src = props.src
  el.muted = true
  try {
    await el.play()
  } catch {
    // Tarayıcı otomatik oynatmayı engellerse kapak görseli ve oynat düğmesi kalır.
    playing.value = false
  }
}
function toggle(): void {
  wanted.value = !playing.value
  void sync()
}
onMounted(() => {
  wanted.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  observer = new IntersectionObserver(([entry]) => {
    visible.value = entry?.isIntersecting ?? false
    void sync()
  }, { rootMargin: '120px 0px' })
  if (root.value) observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
watch(() => props.paused, () => void sync())
</script>

<template>
  <div ref="root" class="base-video">
    <img :src="poster" :alt="alt ?? ''" :loading="eager ? 'eager' : 'lazy'">
    <video ref="video" :class="{ started }" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" @playing="started = playing = true" @pause="playing = false" />
    <button type="button" :aria-label="playing ? 'Videoyu duraklat' : 'Videoyu oynat'" @click="toggle">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path :d="playing ? 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z' : 'M8 5l11 7-11 7z'" /></svg>
    </button>
  </div>
</template>

<style scoped>
/* :where → sayfanın verdiği sınıf, stil dosyaları hangi sırayla yüklenirse yüklensin kazanır. */
:where(.base-video) { position: relative; overflow: hidden; }
.base-video > img, video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: inherit; }
video { opacity: 0; transition: opacity 0.4s ease; } video.started { opacity: 1; }
button { position: absolute; z-index: 2; bottom: 16px; left: 16px; width: 40px; height: 40px; display: grid; place-items: center; border: 0; border-radius: var(--radius-sm); background: rgb(0 0 0 / 0.28); color: #fff; } button:hover { background: rgb(0 0 0 / 0.5); }
</style>
