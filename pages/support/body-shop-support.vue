<script setup lang="ts">
const description = 'Tesla kaporta merkezleri ve onaylı tamirhaneler: konumunuza göre arayın.'
useSeoMeta({ title: 'Kaporta Atölyesi Desteği', description, ogTitle: 'Kaporta Atölyesi Desteği | Tesla', ogDescription: description })
</script>

<template>
  <div class="body-shop">
    <h1>Kaporta Atölyesi Desteği</h1>
    <p>Bir çarpışmadan sonra aracınız kaporta ya da boya onarımı gerektirebilir. Tesla'nın kendi merkezleri ve onaylı tamirhaneler, onarımı orijinal parça ve doğru yöntemle yapar.</p>
    <h2>Tesla Onaylı Tamirhaneler</h2>
    <p>Bağımsız çalışan bu atölyelerin ekipleri Tesla eğitiminden geçer. Randevu, fiyat ve sigorta işlemleri için doğrudan atölyeyle görüşmeniz gerekir. Aracınız yürür durumda değilse önce <NuxtLink to="/contact">yol yardımıyla iletişime geçin</NuxtLink>.</p>
    <PartnerFinder kind="body" placeholder="Konum girin" />
    <p class="legend"><span>Tesla Kaporta Onarım Merkezleri</span> Tesla tarafından işletilir. <span>Tesla Onaylı Tamirhaneler</span> bağımsız işletmelerdir.</p>
  </div>
</template>

<style scoped>
.body-shop { max-width: 848px; margin: 0 auto; padding: 64px 24px 96px; } h1 { font-size: clamp(28px, 2.8vw, 40px); font-weight: 500; line-height: 48px; } h2 { margin-top: 32px; font-size: 20px; font-weight: 500; line-height: 28px; } p { margin-top: 12px; color: var(--color-text-secondary); font-size: 14px; line-height: 20px; } a { color: inherit; text-underline-offset: 4px; } .legend { color: var(--color-muted); font-size: 12px; } .legend span { color: var(--color-ink); font-weight: 500; }
</style>
