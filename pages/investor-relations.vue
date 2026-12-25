<script setup lang="ts">
import { INVESTOR_YEARS, QUARTERS, type Quarter } from '~/data/investors'

useSeoMeta({ title: 'Yatırımcı İlişkileri', description: 'Çeyrek açıklama tarihleri, yıllık toplantılar ve yatırımcı etkinlikleri.', ogTitle: 'Yatırımcı İlişkileri | Tesla' })

const TABS = [{ id: 'quarters', label: 'Üç Aylık Açıklamalar' }, { id: 'other', label: 'Diğer Belgeler ve Etkinlikler' }] as const
const tab = ref<(typeof TABS)[number]['id']>('quarters')
const showAll = ref(false)
const quarters = computed(() => showAll.value ? QUARTERS : QUARTERS.slice(0, 3))
const day = (iso: string): string => new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

interface Doc { title: string, text: string }
const opened = ref<Doc | null>(null)
const openQuarter = (q: Quarter, title: string, text: string): void => { opened.value = { title: `${q.year} ${q.quarter}. Çeyrek: ${title}`, text: `${text} Açıklama tarihi: ${day(q.date)}.` } }
const DOCS = [
  { label: 'Basın Bülteni', head: 'Üretim ve Teslimat', text: 'Çeyrekte üretilen ve teslim edilen araç sayılarını duyuran kısa bülten.' },
  { label: 'Sunum', head: 'Hissedar Sunumu', text: 'Çeyreğin mali özeti, üretim durumu ve gelecek dönem beklentileri.' },
  { label: 'Yayın', head: 'Soru-Cevap Yayını', text: 'Yönetimin sonuçları anlattığı ve yatırımcı sorularını yanıtladığı sesli yayın.' }
]
const filing = (q: Quarter): string => q.quarter === 4 ? '10-K' : '10-Q'
</script>

<template>
  <div class="investors">
    <section class="hero"><div class="copy"><h1>Yatırımcı İlişkileri</h1><p>2026 Yıllık Hissedar Toplantısı</p><BaseButton @click="opened = { title: '2026 Yıllık Hissedar Toplantısı', text: 'Hissedarların gündemi oyladığı ve yönetimin yıl değerlendirmesini paylaştığı yıllık toplantının yayını.' }">Yayını İzle</BaseButton></div><BaseImage src="/images/stories/video-robot.webp" alt="Elini uzatan insansı robot" eager /></section>
    <section class="documents">
      <h2>Belgeler ve Etkinlikler</h2>
      <div class="tabs" role="group" aria-label="Belge türü"><button v-for="t in TABS" :key="t.id" type="button" :aria-pressed="t.id === tab" @click="tab = t.id">{{ t.label }}</button></div>
      <div class="scroll" tabindex="0" role="region" aria-label="Belge tablosu">
        <table v-if="tab === 'quarters'">
          <thead><tr><th>Yıl</th><th>Çeyrek</th><th>Kazanç Tarihi</th><th v-for="d in DOCS" :key="d.head">{{ d.head }}</th><th>SEC Bildirimi</th></tr></thead>
          <tbody v-for="year in quarters" :key="year[0]?.year">
            <tr v-for="(q, i) in year" :key="q.quarter">
              <th v-if="!i" scope="rowgroup" :rowspan="year.length">{{ q.year }}</th><td>Ç{{ q.quarter }}</td><td>{{ day(q.date) }}</td>
              <td v-for="d in DOCS" :key="d.head"><button type="button" @click="openQuarter(q, d.head, d.text)">{{ d.label }}</button></td>
              <td><button type="button" @click="openQuarter(q, filing(q), q.quarter === 4 ? 'Denetlenmiş yıllık mali tabloları içeren resmî rapor.' : 'Üç aylık mali tabloları içeren resmî rapor.')">{{ filing(q) }}</button></td>
            </tr>
          </tbody>
        </table>
        <table v-else>
          <thead><tr><th>Yıl</th><th>Hissedar Toplantısı</th><th>Yatırımcı Etkinlikleri</th><th>Ürün Tanıtımları</th><th>Diğer</th></tr></thead>
          <tbody><tr v-for="y in INVESTOR_YEARS" :key="y.year"><th scope="row">{{ y.year }}</th><td v-for="(list, i) in [y.meeting ? [y.meeting] : [], y.events, y.reveals, y.other]" :key="i"><button v-for="item in list" :key="item" type="button" @click="opened = { title: item, text: `${y.year} yılında yayımlanan belge ya da etkinlik kaydı.` }">{{ item }}</button></td></tr></tbody>
        </table>
      </div>
      <BaseButton v-if="tab === 'quarters'" variant="surface" class="more" :aria-expanded="showAll" @click="showAll = !showAll">{{ showAll ? 'Daha Az Göster' : 'Daha Fazla Göster' }}</BaseButton>
    </section>
    <ModalDialog :open="Boolean(opened)" :title="opened?.title ?? ''" @close="opened = null"><p class="text">{{ opened?.text }}</p><p class="text">Bu site bir ödev olduğu için belgenin kendisi burada bulunmaz.</p></ModalDialog>
  </div>
</template>

<style scoped>
.hero { display: grid; grid-template-columns: 1fr 1fr; align-items: center; min-height: 410px; background: var(--color-surface); } .hero .base-image { height: 410px; object-fit: cover; } .copy { padding: 32px 32px 32px max(20px, calc((100vw - 1120px) / 2)); } h1 { font-size: 40px; font-weight: 500; line-height: 48px; } .copy p { margin: 24px 0; font-size: 17px; font-weight: 500; } .copy .base-button { min-width: 264px; }
.documents { width: min(1120px, 100% - 40px); margin: 0 auto; padding: 40px 0 72px; } h2 { font-size: 28px; font-weight: 500; line-height: 36px; }
.tabs { display: grid; grid-template-columns: 1fr 1fr; margin: 20px 0; padding: 4px; border-radius: var(--radius-sm); background: var(--color-surface); } .tabs button { padding: 8px; border: 0; border-radius: var(--radius-sm); background: none; color: var(--color-muted); font-size: 14px; font-weight: 500; } .tabs [aria-pressed='true'] { background: var(--color-card); color: var(--color-ink); }
.scroll { overflow: auto; max-height: 560px; } table { width: 100%; min-width: 820px; border-collapse: collapse; font-size: 14px; line-height: 20px; text-align: left; } thead th { position: sticky; top: 0; z-index: 1; padding: 12px; background: var(--color-white); box-shadow: inset 0 -1px var(--color-border); font-weight: 500; } td { padding: 9px 12px; } tbody th { padding: 12px; font-size: 17px; font-weight: 500; } tbody { border-bottom: 1px solid var(--color-border); } tbody tr + tr td, tbody tr + tr th { border-top: 1px solid var(--color-divider); }
td button { display: block; padding: 2px 0; border: 0; background: none; color: inherit; text-align: left; text-decoration: underline; text-underline-offset: 4px; } td button:hover { text-decoration-thickness: 2px; } .more { margin-top: 20px; } .text { font-size: 14px; line-height: 20px; color: var(--color-text-secondary); } .text + .text { margin-top: 12px; }
@media (max-width: 760px) { .hero { grid-template-columns: 1fr; } .hero .base-image { height: 240px; } .copy { padding: 40px 20px; } h1 { font-size: 32px; } }
</style>
