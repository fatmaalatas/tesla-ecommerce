<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { testDriveModels, defaultTestDriveModel, istanbulLocations, availableTimeSlots, getUpcomingDriveDates, type TestDriveModel, type TestDriveModelId, type DriveBookingConfirmation } from '~/data/testDrive'

useSeoMeta({
  title: 'Test Sürüşü Planlayın',
  description: 'İstanbul deneyim merkezlerinde Nova veya Lyra ile test sürüşü randevusu alın.',
  ogTitle: 'Test Sürüşü Planlayın | VOLTA'
})

const route = useRoute()
const router = useRouter()

const selectedModelId = ref<TestDriveModelId>('nova')
const selectedLocationId = ref<string>('levent')
const selectedDateIso = ref<string>('')
const selectedTime = ref<string>('')

const dates = getUpcomingDriveDates(7)
selectedDateIso.value = dates[0]?.iso ?? ''

watch(() => route.query.selectedModel, (val) => {
  if (val === 'lyra' || val === 'nova') {
    selectedModelId.value = val as TestDriveModelId
  }
}, { immediate: true })

const selectModel = (id: TestDriveModelId) => {
  selectedModelId.value = id
  router.replace({ query: { ...route.query, selectedModel: id } })
}

const currentModel = computed<TestDriveModel>(() => testDriveModels.find(m => m.id === selectedModelId.value) ?? defaultTestDriveModel)

const filteredLocations = computed(() => 
  istanbulLocations.filter(l => l.availableModels.includes(selectedModelId.value))
)

watch(filteredLocations, (locs) => {
  if (!locs.some(l => l.id === selectedLocationId.value)) {
    selectedLocationId.value = locs[0]?.id ?? ''
  }
}, { immediate: true })

const selectedLocation = computed(() => 
  istanbulLocations.find(l => l.id === selectedLocationId.value) || filteredLocations.value[0]
)

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  hasLicense: false,
  acceptsContact: false
})

const touched = ref({
  firstName: false,
  lastName: false,
  email: false,
  phone: false,
  hasLicense: false
})

const errors = computed(() => ({
  firstName: touched.value.firstName && !form.value.firstName.trim() ? 'Ad alanı zorunludur.' : '',
  lastName: touched.value.lastName && !form.value.lastName.trim() ? 'Soyad alanı zorunludur.' : '',
  email: touched.value.email && (!form.value.email.trim() || !form.value.email.includes('@')) ? 'Geçerli bir e-posta adresi giriniz.' : '',
  phone: touched.value.phone && !form.value.phone.trim() ? 'Telefon numarası zorunludur.' : '',
  hasLicense: touched.value.hasLicense && !form.value.hasLicense ? 'B sınıfı ehliyet sahibi olmanız gereklidir.' : ''
}))

const isFormValid = computed(() => 
  form.value.firstName.trim() &&
  form.value.lastName.trim() &&
  form.value.email.trim() &&
  form.value.email.includes('@') &&
  form.value.phone.trim() &&
  form.value.hasLicense &&
  selectedDateIso.value &&
  selectedTime.value
)

const confirmation = ref<DriveBookingConfirmation | null>(null)

const handleImgError = (e: Event) => {
  const target = e.target as HTMLImageElement
  if (target) {
    target.style.display = 'none'
    const fallback = target.nextElementSibling as HTMLElement
    if (fallback) fallback.style.display = 'flex'
  }
}

onMounted(() => {
  const imgs = document.querySelectorAll<HTMLImageElement>('.model-img')
  imgs.forEach(img => {
    if (img.complete && img.naturalWidth === 0) {
      img.style.display = 'none'
      const fallback = img.nextElementSibling as HTMLElement
      if (fallback) fallback.style.display = 'flex'
    }
  })
})

const submitBooking = () => {
  touched.value = { firstName: true, lastName: true, email: true, phone: true, hasLicense: true }
  if (!isFormValid.value) return

  const randomRef = 'TR-DRV-' + Math.floor(100000 + Math.random() * 900000)
  const dateObj = dates.find(d => d.iso === selectedDateIso.value)

  confirmation.value = {
    referenceCode: randomRef,
    modelName: currentModel.value.name,
    locationName: selectedLocation.value?.name || '',
    locationAddress: selectedLocation.value?.address || '',
    dateLabel: dateObj?.fullLabel || selectedDateIso.value,
    time: selectedTime.value,
    fullName: `${form.value.firstName} ${form.value.lastName}`,
    email: form.value.email
  }
}

const resetBooking = () => {
  confirmation.value = null
  form.value = { firstName: '', lastName: '', email: '', phone: '', hasLicense: false, acceptsContact: false }
  touched.value = { firstName: false, lastName: false, email: false, phone: false, hasLicense: false }
  selectedTime.value = ''
}
</script>

<template>
  <div class="drive-page">
    <div class="drive-container">
      <div v-if="confirmation" class="confirmation-wrapper">
        <div class="confirmation-card">
          <div class="success-icon">✓</div>
          <span class="ref-badge">Referans Kodu: {{ confirmation.referenceCode }}</span>
          <h1 class="conf-title">Test Sürüşünüz Planlandı!</h1>
          <p class="conf-subtitle">Volta deneyim merkezimizde sizi ağırlamaktan mutluluk duyacağız.</p>
          
          <div class="conf-details">
            <div class="detail-row">
              <span class="d-label">Model</span>
              <span class="d-value">{{ confirmation.modelName }}</span>
            </div>
            <div class="detail-row">
              <span class="d-label">Lokasyon</span>
              <span class="d-value">{{ confirmation.locationName }}</span>
            </div>
            <div class="detail-row">
              <span class="d-label">Adres</span>
              <span class="d-value">{{ confirmation.locationAddress }}</span>
            </div>
            <div class="detail-row">
              <span class="d-label">Tarih ve Saat</span>
              <span class="d-value">{{ confirmation.dateLabel }} - {{ confirmation.time }}</span>
            </div>
            <div class="detail-row">
              <span class="d-label">Katılımcı</span>
              <span class="d-value">{{ confirmation.fullName }} ({{ confirmation.email }})</span>
            </div>
          </div>

          <div class="conf-actions">
            <BaseButton variant="primary" to="/">Ana Sayfaya Dön</BaseButton>
            <button type="button" class="btn-reset" @click="resetBooking">Yeni Randevu Oluştur</button>
          </div>
        </div>
      </div>

      <div v-else class="drive-grid">
        <!-- Left Column (Sticky): Vegaummary + Map -->
        <div class="drive-left">
          <div class="vegaummary-card">
            <div class="model-media">
              <img 
                :src="currentModel.image" 
                :alt="currentModel.name" 
                class="model-img"
                @error="handleImgError"
              />
              <div class="model-fallback-gradient" style="display: none;">
                <span>{{ currentModel.name }}</span>
              </div>
              <span class="model-badge">{{ currentModel.badge }}</span>
            </div>
            <div class="model-info">
              <h2 class="model-name">{{ currentModel.name }}</h2>
              <p class="model-tagline">{{ currentModel.tagline }}</p>
              <div class="vegapecs">
                <div class="spec-item">
                  <span class="spec-val">{{ currentModel.rangeWltp }}</span>
                  <span class="spec-lbl">Menzil</span>
                </div>
                <div class="spec-item">
                  <span class="spec-val">{{ currentModel.acceleration }}</span>
                  <span class="spec-lbl">Hızlanma</span>
                </div>
                <div class="spec-item">
                  <span class="spec-val">{{ currentModel.topSpeed }}</span>
                  <span class="spec-lbl">Son Hız</span>
                </div>
              </div>
            </div>
          </div>

          <IstanbulDriveMap 
            :locations="filteredLocations" 
            :selected-location-id="selectedLocationId" 
            @select="selectedLocationId = $event" 
          />
        </div>

        <!-- Right Column: 4-Step Booking Form -->
        <div class="drive-right">
          <div class="booking-card">
            <h1 class="page-main-title">Test Sürüşü Planlayın</h1>
            <p class="page-main-desc">İstanbul'daki deneyim merkezlerimizde Volta'yı keşfedin.</p>

            <form @submit.prevent="submitBooking" class="booking-form" novalidate>
              <!-- Step 1: Vegaelection -->
              <div class="form-section">
                <h3 class="section-title">1. Vegaeçin</h3>
                <div class="model-cards-grid">
                  <button 
                    v-for="m in testDriveModels" 
                    :key="m.id"
                    type="button" 
                    class="vegaelect-card"
                    :class="{ active: selectedModelId === m.id }"
                    @click="selectModel(m.id)"
                  >
                    <span class="m-name">{{ m.name }}</span>
                    <span class="m-desc">{{ m.tagline }}</span>
                  </button>
                </div>
              </div>

              <!-- Step 2: Location Selection -->
              <div class="form-section">
                <h3 class="section-title">2. Lokasyon Seçin</h3>
                <div class="location-cards-grid">
                  <button 
                    v-for="loc in filteredLocations" 
                    :key="loc.id"
                    type="button" 
                    class="location-select-card"
                    :class="{ active: selectedLocationId === loc.id }"
                    @click="selectedLocationId = loc.id"
                  >
                    <span class="l-side">{{ loc.side }}</span>
                    <span class="l-name">{{ loc.name }}</span>
                    <span class="l-dist">{{ loc.district }}</span>
                  </button>
                </div>
              </div>

              <!-- Step 3: Date & Time -->
              <div class="form-section">
                <h3 class="section-title">3. Tarih ve Saat Seçin</h3>
                <div class="dates-slider">
                  <button 
                    v-for="d in dates" 
                    :key="d.iso"
                    type="button"
                    class="date-pill"
                    :class="{ active: selectedDateIso === d.iso }"
                    @click="selectedDateIso = d.iso"
                  >
                    <span class="d-day">{{ d.dayShort }}</span>
                    <span class="d-num">{{ d.dayNum }}</span>
                    <span class="d-mon">{{ d.monthShort }}</span>
                  </button>
                </div>

                <div class="time-slots-grid">
                  <button 
                    v-for="slot in availableTimeSlots" 
                    :key="slot.time"
                    type="button"
                    class="time-slot-btn"
                    :class="{ active: selectedTime === slot.time }"
                    :disabled="!slot.available"
                    @click="selectedTime = slot.time"
                  >
                    {{ slot.time }}
                  </button>
                </div>
              </div>

              <!-- Step 4: Contact Info & Submit -->
              <div class="form-section">
                <h3 class="section-title">4. Kişisel Bilgiler</h3>
                <div class="form-row-2">
                  <div class="input-group">
                    <label for="firstName">Ad</label>
                    <input 
                      id="firstName" 
                      v-model="form.firstName" 
                      type="text" 
                      placeholder="Adınız" 
                      @blur="touched.firstName = true"
                    />
                    <span v-if="errors.firstName" class="error-msg">{{ errors.firstName }}</span>
                  </div>
                  <div class="input-group">
                    <label for="lastName">Soyad</label>
                    <input 
                      id="lastName" 
                      v-model="form.lastName" 
                      type="text" 
                      placeholder="Soyadınız" 
                      @blur="touched.lastName = true"
                    />
                    <span v-if="errors.lastName" class="error-msg">{{ errors.lastName }}</span>
                  </div>
                </div>

                <div class="input-group">
                  <label for="email">E-posta</label>
                  <input 
                    id="email" 
                    v-model="form.email" 
                    type="email" 
                    placeholder="ornek@domain.com" 
                    @blur="touched.email = true"
                  />
                  <span v-if="errors.email" class="error-msg">{{ errors.email }}</span>
                </div>

                <div class="input-group">
                  <label for="phone">Telefon Numarası</label>
                  <input 
                    id="phone" 
                    v-model="form.phone" 
                    type="tel" 
                    placeholder="05XX XXX XX XX" 
                    @blur="touched.phone = true"
                  />
                  <span v-if="errors.phone" class="error-msg">{{ errors.phone }}</span>
                </div>

                <div class="checkbox-group">
                  <label class="checkbox-label">
                    <input 
                      v-model="form.hasLicense" 
                      type="checkbox" 
                      @change="touched.hasLicense = true"
                    />
                    <span>Geçerli bir B sınıfı sürücü belgesine sahibim. *</span>
                  </label>
                  <span v-if="errors.hasLicense" class="error-msg">{{ errors.hasLicense }}</span>
                </div>

                <div class="checkbox-group">
                  <label class="checkbox-label">
                    <input v-model="form.acceptsContact" type="checkbox" />
                    <span>Volta araçları, etkinlikleri ve güncellemeleri hakkında bilgi almak istiyorum.</span>
                  </label>
                </div>

                <button type="submit" class="submit-btn" >
                  Test Sürüşü Randevusu Oluştur
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.drive-page {
  background: #f4f5f7;
  min-height: 100vh;
  padding: 40px 20px 80px;
}
.drive-container {
  max-width: 1280px;
  margin: 0 auto;
}
.drive-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 32px;
  align-items: start;
}
@media (max-width: 960px) {
  .drive-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
.drive-left {
  position: sticky;
  top: 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.vegaummary-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}
.model-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #111827;
  display: flex;
  align-items: center;
  justify-content: center;
}
.model-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.model-fallback-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
  color: #ffffff;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 700;
}
.model-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  background: #0E8F7E;
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 20px;
  text-transform: uppercase;
}
.model-info {
  padding: 24px;
}
.model-name {
  font-size: 24px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 6px;
}
.model-tagline {
  font-size: 14px;
  color: #4b5563;
  margin: 0 0 20px;
}
.vegapecs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  border-top: 1px solid #e5e7eb;
  padding-top: 16px;
}
.spec-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.spec-val {
  font-size: 13px;
  font-weight: 700;
  color: #111827;
}
.spec-lbl {
  font-size: 11px;
  color: #6b7280;
}
.booking-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}
.page-main-title {
  font-size: 28px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 8px;
}
.page-main-desc {
  font-size: 14px;
  color: #4b5563;
  margin: 0 0 32px;
}
.form-section {
  margin-bottom: 32px;
}
.section-title {
  font-size: 16px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 16px;
}
.model-cards-grid, .location-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
.vegaelect-card, .location-select-card {
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: all 0.2s ease;
}
.vegaelect-card:hover, .location-select-card:hover {
  border-color: #9ca3af;
}
.vegaelect-card.active, .location-select-card.active {
  border-color: #0E8F7E;
  background: #eff6ff;
}
.m-name, .l-name {
  font-size: 14px;
  font-weight: 700;
  color: #111827;
}
.m-desc, .l-dist {
  font-size: 12px;
  color: #4b5563;
}
.l-side {
  font-size: 10px;
  font-weight: 700;
  color: #0E8F7E;
  text-transform: uppercase;
}
.dates-slider {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
  margin-bottom: 16px;
}
.date-pill {
  flex: 0 0 72px;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px 8px;
  text-align: center;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transition: all 0.2s ease;
}
.date-pill.active {
  border-color: #0E8F7E;
  background: #eff6ff;
}
.d-day {
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
}
.date-pill.active .d-day {
  color: #0E8F7E;
}
.d-num {
  font-size: 16px;
  font-weight: 700;
  color: #111827;
}
.d-mon {
  font-size: 11px;
  color: #6b7280;
}
.time-slots-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
@media (max-width: 640px) {
  .time-slots-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
.time-slot-btn {
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  padding: 10px;
  font-size: 13px;
  font-weight: 600;
  color: #111827;
  cursor: pointer;
  transition: all 0.2s ease;
}
.time-slot-btn:hover:not(:disabled) {
  border-color: #0E8F7E;
}
.time-slot-btn.active {
  background: #0E8F7E;
  color: #ffffff;
  border-color: #0E8F7E;
}
.time-slot-btn:disabled {
  background: #f3f4f6;
  color: #9ca3af;
  border-color: #e5e7eb;
  cursor: not-allowed;
  text-decoration: line-through;
}
.form-row-2 {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
}
.input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}
.input-group label {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
}
.input-group input {
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  color: #111827;
  outline: none;
  transition: border-color 0.2s ease;
}
.input-group input:focus {
  border-color: #0E8F7E;
  box-shadow: 0 0 0 3px rgba(62, 106, 225, 0.15);
}
.error-msg {
  font-size: 12px;
  color: #dc2626;
  font-weight: 500;
}
.checkbox-group {
  margin-bottom: 16px;
}
.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13px;
  color: #374151;
  cursor: pointer;
}
.checkbox-label input {
  margin-top: 2px;
  width: 16px;
  height: 16px;
  accent-color: #0E8F7E;
}
.submit-btn {
  width: 100%;
  background: #0E8F7E;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 14px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease;
  margin-top: 8px;
}
.submit-btn:hover:not(:disabled) {
  background: #3158c7;
}
.submit-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}
.confirmation-wrapper {
  max-width: 600px;
  margin: 40px auto;
}
.confirmation-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);
}
.success-icon {
  width: 64px;
  height: 64px;
  background: #dcfce7;
  color: #16a34a;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 700;
  margin: 0 auto 20px;
}
.ref-badge {
  background: #eff6ff;
  color: #0E8F7E;
  font-size: 13px;
  font-weight: 700;
  padding: 6px 16px;
  border-radius: 20px;
  display: inline-block;
  margin-bottom: 16px;
}
.conf-title {
  font-size: 26px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 8px;
}
.conf-subtitle {
  font-size: 14px;
  color: #4b5563;
  margin: 0 0 32px;
}
.conf-details {
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
}
.detail-row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}
.d-label {
  color: #6b7280;
  font-weight: 500;
}
.d-value {
  color: #111827;
  font-weight: 600;
  text-align: right;
}
.conf-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.btn-reset {
  background: transparent;
  border: 1px solid #d1d5db;
  color: #374151;
  border-radius: 6px;
  padding: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn-reset:hover {
  background: #f3f4f6;
  border-color: #9ca3af;
}
</style>
