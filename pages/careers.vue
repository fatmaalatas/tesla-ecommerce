<script setup lang="ts">
import { JOBS, careerBlocks } from '~/data/careers'

const description = 'Üretim, servis, yapay zekâ ve yazılım ekiplerinde örnek ilanlar.'
useSeoMeta({ title: 'Kariyer', description, ogTitle: 'Kariyer | Tesla', ogDescription: description, ogImage: '/images/stories/video-megapack-factory.webp' })
const FACTS = [{ value: '150+', label: 'Ekip' }, { value: '53', label: 'Ülke' }, { value: '1', label: 'Misyon' }]
const query = ref('')
const found = computed(() => {
  const words = query.value.toLocaleLowerCase('tr').split(/\s+/).filter(Boolean)
  return JOBS.filter(j => words.every(w => `${j.title} ${j.team} ${j.city}`.toLocaleLowerCase('tr').includes(w)))
})
const showJobs = (): void => { document.getElementById('roller')?.scrollIntoView({ behavior: 'smooth' }) }
</script>

<template>
  <div>
    <VideoHero large title="Kariyer" subtitle="Harika Bir Bolluk Dünyası İnşa Edin" image="/images/stories/video-megapack-factory.webp" video="/videos/megapack-factory.mp4" :facts="FACTS">
      <form class="find" role="search" @submit.prevent="showJobs"><BaseInput v-model="query" type="search" placeholder="Rol veya Departmana Göre Ara" aria-label="Rol veya Departmana Göre Ara" /><button type="submit" aria-label="Ara"><NavIcon name="search" :size="20" /></button></form>
    </VideoHero>
    <ModelStory :blocks="careerBlocks" theme="light" />
    <section id="roller" class="jobs">
      <h2>Açık Roller</h2>
      <p role="status">{{ found.length ? `${found.length} rol listeleniyor.` : 'Bu aramaya uygun rol yok.' }} <button v-if="query" type="button" class="text-link" @click="query = ''">Aramayı temizle</button></p>
      <ul><li v-for="j in found" :key="j.title"><strong>{{ j.title }}</strong><span>{{ j.team }}</span><span>{{ j.city }}</span></li></ul>
      <p class="form-note">İlanlar bu ödev için yazılmış örneklerdir, başvuru alınmaz.</p>
    </section>
    <section class="join"><BaseImage src="/images/pages/robots-event.webp" alt="" /><div><h2>Bize Katılın</h2><BaseButton to="#roller">İşleri Keşfedin</BaseButton></div></section>
  </div>
</template>

<style scoped>
.find { position: relative; width: min(480px, 100%); } .find :deep(.base-input) { min-height: 48px; padding-right: 56px; border: 0; color: var(--color-ink); } .find button { position: absolute; top: 4px; right: 4px; display: grid; place-items: center; width: 40px; height: 40px; border: 0; background: none; color: var(--color-ink); }
.jobs { max-width: 1140px; margin: 0 auto; padding: 0 24px 96px; scroll-margin-top: 88px; } h2 { font-size: clamp(24px, 1.95vw, 28px); font-weight: 500; line-height: 36px; } .jobs p { margin-top: 4px; font-size: 14px; color: var(--color-muted); } ul { margin: 16px 0; } li { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 16px; padding: 18px 0; border-bottom: 1px solid var(--color-divider); font-size: 14px; } li strong { font-weight: 500; } li span { color: var(--color-muted); } @media (max-width: 600px) { li { grid-template-columns: 1fr 1fr; } li strong { grid-column: 1 / -1; } }
.join { position: relative; height: 88svh; min-height: 480px; margin-top: 96px; overflow: hidden; background: var(--color-night); color: #fff; text-align: center; } .join > .base-image { position: absolute; inset: 0; } .join::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(0 0 0 / 0.6), transparent 60%); } .join > div { position: relative; z-index: 1; padding: 104px 24px 0; } .join h2 { margin-bottom: 24px; color: #fff; font-size: clamp(36px, 4.45vw, 64px); font-weight: 500; line-height: 1.12; } .join .base-button { min-width: 204px; }
</style>
