<script setup lang="ts">
import { superchargerBusinessPage as page } from '~/data/brochures/business'

useSeoMeta({ title: page.title, description: page.description, ogTitle: `${page.title} | Tesla`, ogDescription: page.description, ogImage: page.image })
const specs = [
  { title: 'V4 Supercharger Yeri', specs: [{ name: 'Maksimum Çıkış Gücü', value: 'Binek araçlar için 500 kW, Semi için 1,2 MW' }, { name: 'Sürekli Akım', value: '615 A' }, { name: 'Voltaj Aralığı', value: '0-1.000 VDC' }, { name: 'Kablo Uzunluğu', value: '3 m' }, { name: 'İletişim', value: 'ISO 15118-2, OCPI' }, { name: 'Ödeme Terminali', value: 'İsteğe bağlı' }, { name: 'Şarj Standartları', value: 'NACS, CCS1, CCS2, GB/T, MCS' }] },
  { title: 'V4 Kabin', specs: [{ name: 'Maksimum DC Çıkış', value: '1.200 kW (8 şarj yeri arasında paylaşılır)' }, { name: 'Çıkış Voltaj Aralığı (DC)', value: '180-1.000 VDC' }, { name: 'Kabin-Şarj Yeri Kablo Mesafesi', value: '100 m\'ye kadar' }, { name: 'Verimlilik', value: '>%96' }, { name: 'Soğutma', value: 'Düşük gürültü, havalandırma gerekmez' }] }
]
</script>

<template>
  <BrochureView :page="page"><SpecSheet title="Teknik Özellikler" :groups="specs" class="sheet" /></BrochureView>
</template>

<style scoped>
.sheet { margin: 128px 0 -128px; }
@media (max-width: 860px) { .sheet { margin: 80px 0 -80px; } }
</style>
