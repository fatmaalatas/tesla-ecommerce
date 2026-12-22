<script setup lang="ts">
import { computed } from 'vue'
import type { DriveLocation } from '~/data/testDrive'

const props = defineProps<{
  locations: DriveLocation[]
  selectedLocationId: string
}>()

const emit = defineEmits<{
  select: [locationId: string]
}>()

const activeLocation = computed(() => 
  props.locations.find(l => l.id === props.selectedLocationId) || props.locations[0]
)
</script>

<template>
  <div class="istanbul-drive-map-card">
    <div class="map-container">
      <svg viewBox="0 0 600 380" class="istanbul-svg" aria-label="İstanbul Haritası">
        <rect width="600" height="380" fill="#DDE6F0" />
        <text x="300" y="340" fill="#94A3B8" font-size="12" font-weight="600" text-anchor="middle" letter-spacing="2">MARMARA DENİZİ</text>
        <path d="M0,0 L380,0 L360,110 L340,140 L350,180 L320,210 L280,240 L220,260 L140,270 L0,260 Z" fill="#F4F5F7" stroke="#CBD5E1" stroke-width="2" />
        <text x="180" y="130" fill="#94A3B8" font-size="13" font-weight="700" letter-spacing="1">AVRUPA YAKASI</text>
        <path d="M310,170 Q330,165 345,180" fill="none" stroke="#DDE6F0" stroke-width="6" stroke-linecap="round" />
        <path d="M360,110 Q375,135 365,170 Q355,200 380,220" fill="none" stroke="#DDE6F0" stroke-width="12" stroke-linecap="round" />
        <path d="M380,0 L600,0 L600,380 L380,380 Q370,300 390,240 Q400,200 375,170 Z" fill="#F4F5F7" stroke="#CBD5E1" stroke-width="2" />
        <text x="470" y="200" fill="#94A3B8" font-size="13" font-weight="700" letter-spacing="1">ANADOLU YAKASI</text>
      </svg>
      <button
        v-for="loc in locations"
        :key="loc.id"
        type="button"
        class="map-pin"
        :class="{ active: loc.id === selectedLocationId }"
        :style="{ left: `${(loc.mapX / 600) * 100}%`, top: `${(loc.mapY / 380) * 100}%` }"
        @click="emit('select', loc.id)"
      >
        <span class="pin-dot"></span>
        <span class="pin-label">{{ loc.name.replace('Tesla ', '') }}</span>
      </button>
    </div>
    <div v-if="activeLocation" class="location-info-bar">
      <div class="info-left">
        <span class="side-badge">{{ activeLocation.side }}</span>
        <h3 class="location-title">{{ activeLocation.name }}</h3>
        <p class="location-address">{{ activeLocation.address }}</p>
      </div>
      <div class="info-right">
        <div class="info-row">
          <span class="info-label">Çalışma Saatleri:</span>
          <span class="info-value">{{ activeLocation.hours }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Telefon:</span>
          <span class="info-value">{{ activeLocation.phone }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.istanbul-drive-map-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}
.map-container {
  position: relative;
  width: 100%;
  aspect-ratio: 600 / 380;
  background: #DDE6F0;
}
.istanbul-svg {
  width: 100%;
  height: 100%;
  display: block;
}
.map-pin {
  position: absolute;
  transform: translate(-50%, -50%);
  background: #171A20;
  border: 2px solid #ffffff;
  color: #ffffff;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  transition: all 0.2s ease;
  z-index: 2;
}
.map-pin:hover {
  transform: translate(-50%, -50%) scale(1.05);
  background: #3E6AE1;
}
.map-pin.active {
  background: #3E6AE1;
  box-shadow: 0 0 0 4px rgba(62, 106, 225, 0.25), 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 3;
}
.pin-dot {
  width: 6px;
  height: 6px;
  background: #ffffff;
  border-radius: 50%;
}
.pin-label {
  white-space: nowrap;
}
.location-info-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background: #f9fafb;
  border-top: 1px solid #e5e7eb;
  gap: 20px;
}
.info-left {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.side-badge {
  align-self: flex-start;
  background: #e0e7ff;
  color: #3730a3;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  text-transform: uppercase;
}
.location-title {
  font-size: 16px;
  font-weight: 700;
  color: #111827;
  margin: 0;
}
.location-address {
  font-size: 13px;
  color: #4b5563;
  margin: 0;
  max-width: 320px;
  line-height: 1.4;
}
.info-right {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: right;
}
.info-row {
  display: flex;
  gap: 8px;
  font-size: 13px;
  justify-content: flex-end;
}
.info-label {
  color: #6b7280;
  font-weight: 500;
}
.info-value {
  color: #111827;
  font-weight: 600;
}
@media (max-width: 640px) {
  .location-info-bar {
    flex-direction: column;
    align-items: flex-start;
  }
  .info-right {
    text-align: left;
  }
  .info-row {
    justify-content: flex-start;
  }
}
</style>
