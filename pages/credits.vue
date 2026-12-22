<script setup lang="ts">
import type { ImageCredit } from '~~/types'
import rows from '~/data/image-credits.json'

const credits: ImageCredit[] = rows
const description = 'Sitede kullanılan fotoğraf ve videoların sahipleri, kaynak sayfaları ve lisansları.'
useSeoMeta({ title: 'Görsel kaynakları', description, ogTitle: 'Görsel kaynakları | Tesla', ogDescription: description })
</script>

<template>
  <article class="container">
    <h1 class="page-title">Görsel kaynakları</h1>
    <p class="page-lead">Sitedeki {{ credits.length }} fotoğraf ve videoyu paylaşan kişilere teşekkürler. Görseller kırpıldı ve küçültüldü, araçların arka planı silindi, ana sayfadaki Model Y iki fotoğraftan birleştirildi; CC BY-SA lisanslı olanların bu halleri de aynı lisansla paylaşılır.</p>
    <p class="form-note">Mağaza ürünlerindeki fotoğraflar temsilîdir, gerçek bir Tesla ürününü göstermeyebilir.</p>
    <ul>
      <li v-for="credit in credits" :key="credit.url">
        <div class="thumb"><BaseImage :src="`/images/${credit.files[0]}`" alt="" /></div>
        <div class="info">
          <strong>{{ credit.author }}</strong>
          <a :href="credit.url" target="_blank" rel="noopener">{{ credit.title }}</a>
          <a :href="credit.licenseUrl" target="_blank" rel="noopener license">{{ credit.license }}</a>
        </div>
      </li>
    </ul>
  </article>
</template>

<style scoped>
ul { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 20px; margin-top: 32px; }
li { display: flex; gap: 14px; min-width: 0; font-size: 13px; }
.thumb { flex: 0 0 84px; height: 84px; border-radius: var(--radius-sm); overflow: hidden; background: var(--color-surface); }
.info { display: grid; gap: 2px; align-content: center; min-width: 0; overflow-wrap: anywhere; }
.info strong { font-weight: 500; } .info a { color: var(--color-muted); }
</style>
