<script setup lang="ts">
import type { Map as LeafletMap, Marker, Polyline } from 'leaflet'
import type { StoreLocation } from '~~/types'
import 'leaflet/dist/leaflet.css'

/** `route` verilirse noktalar çizgiyle birleştirilir ve harita rotaya odaklanır. */
const props = defineProps<{ locations: Pick<StoreLocation, 'id' | 'name' | 'lat' | 'lng'>[], selected?: string, route?: { lat: number, lng: number }[] }>()
const emit = defineEmits<{ select: [id: string] }>()
const root = ref<HTMLElement | null>(null)
const offline = ref(false)
let map: LeafletMap | undefined
let leaflet: typeof import('leaflet') | undefined
let markers: Marker[] = []
let line: Polyline | undefined

function draw(): void {
  if (!map || !leaflet) return
  const L = leaflet
  markers.forEach(m => m.remove())
  markers = props.locations.map((l) => {
    const active = l.id === props.selected
    const icon = L.divIcon({ className: `store-pin${active ? ' active' : ''}`, iconSize: [30, 30], iconAnchor: [15, 30] })
    return L.marker([l.lat, l.lng], { icon, title: l.name, alt: l.name, zIndexOffset: active ? 500 : 0 })
      .on('click', () => emit('select', l.id))
      .addTo(map as LeafletMap)
  })
}
function drawRoute(): void {
  line?.remove()
  if (map && leaflet && props.route?.length) line = leaflet.polyline(props.route.map(p => [p.lat, p.lng]), { color: '#3E6AE1', weight: 4 }).addTo(map)
}
function fit(): void {
  const points = props.route?.length ? props.route : props.locations
  if (!map || !leaflet || !points.length) return
  map.fitBounds(leaflet.latLngBounds(points.map(l => [l.lat, l.lng])), { padding: [48, 48], maxZoom: 13 })
}

// Leaflet pencere nesnesine ihtiyaç duyduğu için yalnızca tarayıcıda yüklenir.
onMounted(async () => {
  leaflet = await import('leaflet')
  if (!root.value) return
  map = leaflet.map(root.value, { scrollWheelZoom: false })
  leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> katkıcıları' })
    .on('tileerror', () => { offline.value = true })
    .on('tileload', () => { offline.value = false })
    .addTo(map)
  fit()
  draw()
  drawRoute()
})
onBeforeUnmount(() => map?.remove())
watch(() => props.locations, () => { fit(); draw() })
watch(() => props.route, () => { drawRoute(); fit() })
watch(() => props.selected, (id) => {
  draw()
  const target = props.locations.find(l => l.id === id)
  if (target) map?.panTo([target.lat, target.lng])
})
</script>

<template>
  <div class="store-map">
    <div ref="root" class="canvas" role="region" aria-label="Mağaza haritası" />
    <p v-if="offline" class="offline" role="status">Harita yüklenemedi. Konumu listeden seçebilirsiniz.</p>
  </div>
</template>

<style scoped>
.store-map { position: relative; z-index: 0; height: 100%; min-height: 360px; border-radius: var(--radius); overflow: hidden; background: var(--color-surface); }
.canvas { position: absolute; inset: 0; }
.canvas :deep(.leaflet-tile-pane) { filter: grayscale(0.85) contrast(0.95) brightness(1.04); }
/* Leaflet konumu transform ile verir; döndürme bu yüzden iç öğeye uygulanır. */
.canvas :deep(.store-pin)::before { content: ''; position: absolute; inset: 0; border: 3px solid #fff; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); background: #cc0000; box-shadow: -2px 2px 6px rgb(0 0 0 / 0.35); }
.canvas :deep(.store-pin.active)::before { background: #a80000; transform: rotate(-45deg) scale(1.35); }
.offline { position: absolute; inset: auto 12px 28px; z-index: 500; padding: 10px 14px; border-radius: var(--radius-sm); background: var(--color-card); font-size: 14px; }
</style>
