<script setup lang="ts">
import { SAFETY_BARS, SAFETY_CAUSES, SAFETY_FACTS, safetyDrops, safetyMethod, safetyPillars, safetyQuestions } from '~/data/brochures/safety'

const description = 'Tesla Assisted Driving ile kat edilen yol, çarpışma verileri ve güvenlik özellikleri.'
useSeoMeta({ title: 'Araç Güvenlik Raporu', description, ogTitle: 'Araç Güvenlik Raporu | Tesla', ogDescription: description, ogImage: '/images/stories/video-drive-assist.webp' })
</script>

<template>
  <div class="report">
    <section class="cover">
      <BaseVideo src="/videos/drive-assist.mp4" poster="/images/stories/video-drive-assist.webp" alt="Sürüş desteği açıkken araç ekranı ve yol" eager class="film" />
      <div class="head">
        <div><h1>Tesla Assisted Driving</h1><p>Araç Güvenlik Raporu</p><BaseButton to="/models/model-y#guvenlik">Ek Bilgi</BaseButton></div>
        <p class="count"><strong>31,1 milyar</strong>Kat Edilen Kilometre<span><b>12,4 milyar</b> Şehirde Kat Edilen Kilometre</span></p>
      </div>
    </section>

    <div class="body">
      <section class="story-inner">
        <h2>Tesla Assisted Driving Sizi Daha Güvende Tutar</h2>
        <p class="lead">Sistem etkinken, siz de yolu izlerken çarpışmalar arasında geçen mesafe belirgin biçimde uzar.</p>
        <ul class="tiles three"><li v-for="item in safetyDrops" :key="item.label"><NavIcon :name="item.icon" :size="32" /><strong class="blue">{{ item.value }}<small>x</small></strong><span>{{ item.label }}</span></li></ul>
      </section>

      <StoryBars v-bind="SAFETY_BARS" />

      <section class="story-inner">
        <BaseImage src="/images/pages/night-street.webp" alt="Gece ışıklı bir caddede ilerleyen araçlar" class="wide" />
        <h2>Tesla Her Şeyi Görebilir</h2>
        <p class="lead">Sekiz dış kamera aracın çevresini 360 derece izler. Sistem gelen görüntüyü anında işler; yorulmaz, gözünü yoldan ayırmaz.</p>
      </section>

      <section class="story-inner">
        <h2>Dünyanın En Güvenlisi Olacak Şekilde Tasarlandı</h2>
        <p class="lead">Güvenlik kazadan önce başlar, kaza anında ve sonrasında da sürer. <NuxtLink to="/models/model-3#guvenlik">Ek Bilgi</NuxtLink></p>
        <ul class="tiles four">
          <li><h3>5 Yıldızlı Güvenlik Derecelendirmeleri</h3><span class="stars" role="img" aria-label="5 üzerinden 5 yıldız"><NavIcon v-for="n in 5" :key="n" name="star" :size="22" filled /></span></li>
          <li v-for="item in safetyPillars" :key="item.title"><h3>{{ item.title }}</h3><span v-for="line in item.lines" :key="line">{{ line }}</span></li>
        </ul>
      </section>

      <section class="story-inner">
        <h2>Tesla Assisted Driving Hayatları Kurtarır ve Yaralanmaları Önler</h2>
        <p class="lead">Kazaların çoğu insan hatasından doğar. Bu hatalar azaldıkça ABD yollarındaki kayıplar da azalır.</p>
        <ul class="tiles two"><li v-for="fact in SAFETY_FACTS" :key="fact.value"><strong class="blue">{{ fact.value }}<small>+</small></strong><b>{{ fact.label }}</b><span>{{ fact.text }}</span></li></ul>
        <ul class="tiles four causes"><li v-for="cause in SAFETY_CAUSES" :key="cause.label"><strong>{{ cause.value }}<small>%</small></strong><span>{{ cause.label }}</span></li></ul>
        <p class="source">Kaynak: NHTSA, 2023</p>
      </section>

      <StoryQuestions title="Yöntem" :items="safetyMethod" />
      <StoryQuestions title="SSS" :items="safetyQuestions" />

      <section class="story-inner last">
        <div><h2>Tesla Assisted Driving Hakkında Ek Bilgi</h2><p>Sürücüyü, yolcuyu ve yayayı birlikte düşünen bir tasarım.</p><BaseButton to="/models/model-y#guvenlik">Ek Bilgi</BaseButton></div>
        <BaseImage src="/images/stories/model-y-road.webp" alt="Yolda ilerleyen Model Y" />
      </section>
    </div>
  </div>
</template>

<style scoped>
.report { --story-ink: var(--color-ink); --story-muted: var(--color-muted); --story-line: var(--color-border); } .report :deep(.story-inner), .cover { width: 100%; padding-inline: clamp(20px, 11.2vw, 168px); }
.cover { padding-top: 8px; padding-bottom: 64px; } .film { display: block; width: 100%; aspect-ratio: 2; border-radius: var(--radius); object-fit: cover; overflow: hidden; }
.head { display: flex; justify-content: space-between; gap: 32px; margin-top: 28px; } h1 { font-size: clamp(28px, 2.8vw, 40px); font-weight: 500; line-height: 48px; } .head p { color: var(--color-muted); font-size: 20px; line-height: 28px; } .head .base-button { width: 264px; margin-top: 20px; }
.head .count { text-align: right; } .count strong { display: block; color: var(--color-accent-text); font-size: clamp(28px, 2.8vw, 40px); font-weight: 500; line-height: 48px; } .count span { display: block; } .count b { color: var(--color-accent-text); font-weight: 500; }
.body { display: grid; gap: 112px; padding: 80px 0 112px; background: var(--color-surface); }
.body :deep(h2) { font-size: clamp(26px, 2.37vw, 34px); font-weight: 500; line-height: 1.25; letter-spacing: -0.01em; } .body :deep(.story-questions h2) { font-size: clamp(24px, 1.95vw, 28px); line-height: 36px; } .body :deep(.lead) { margin-top: 4px; color: var(--color-muted); font-size: 20px; line-height: 28px; } .lead a { color: inherit; text-underline-offset: 4px; }
.wide { height: auto; aspect-ratio: 2; margin-bottom: 32px; border-radius: var(--radius); object-fit: cover; }
.tiles { display: grid; gap: 8px; margin: 24px 0 0; padding: 0; list-style: none; } .three { grid-template-columns: repeat(3, minmax(0, 1fr)); } .two { grid-template-columns: repeat(2, minmax(0, 1fr)); } .four { grid-template-columns: repeat(4, minmax(0, 1fr)); } .causes { margin-top: 8px; }
.tiles li { display: grid; align-content: start; gap: 6px; padding: 40px 32px; border-radius: var(--radius); background: var(--color-card); color: var(--color-text-secondary); font-size: 14px; line-height: 20px; } .tiles strong { color: var(--color-ink); font-size: clamp(26px, 2.37vw, 34px); font-weight: 500; line-height: 1.2; } .tiles .blue { color: var(--color-accent-text); font-size: clamp(36px, 4vw, 56px); line-height: 1.1; } .tiles small { margin-left: 3px; font-size: 0.6em; } .tiles b { color: var(--color-ink); font-size: 17px; font-weight: 500; line-height: 24px; }
h3 { margin-bottom: 6px; font-size: 17px; font-weight: 500; line-height: 24px; } .stars { display: flex; gap: 3px; color: #fbb01b; } .source { margin-top: 12px; color: var(--color-muted); font-size: 12px; }
.last { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 48px; align-items: center; } .last h2 { font-size: clamp(28px, 2.8vw, 40px); line-height: 1.2; } .last p { margin: 8px 0 20px; color: var(--color-muted); } .last .base-button { width: 200px; } .last .base-image { height: auto; aspect-ratio: 16 / 9; border-radius: var(--radius); }
@media (max-width: 860px) { .head { flex-direction: column; } .head .count { text-align: left; } .body { gap: 72px; padding-block: 56px 72px; } .four { grid-template-columns: repeat(2, minmax(0, 1fr)); } .three, .last { grid-template-columns: minmax(0, 1fr); } .tiles li { padding: 24px 20px; } .body :deep(.lead) { font-size: 17px; line-height: 24px; } .last .base-image { order: -1; } }
@media (max-width: 520px) { .two, .four { grid-template-columns: minmax(0, 1fr); } }
</style>
