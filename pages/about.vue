<script setup lang="ts">
useSeoMeta({ title: 'Hakkımızda', description: 'Bu site, web programlama dersi için hazırlanmış bir Tesla arayüzü çalışmasıdır. Tesla ile bağlantısı yoktur.', ogTitle: 'Hakkımızda | Tesla', ogDescription: 'Bu site, web programlama dersi için hazırlanmış bir Tesla arayüzü çalışmasıdır. Tesla ile bağlantısı yoktur.' })
</script>

<template>
  <article class="container container-narrow">
    <h1 class="page-title">Hakkımızda</h1>
    <p class="page-lead">Bu site, web programlama dersi için hazırlanmış bir Tesla arayüzü çalışmasıdır. Tesla ile bağlantısı yoktur.</p>
    <section class="section">
      <h2 class="section-title">Neyi anlatıyoruz?</h2>
      <p>Elektrikli araç, ev enerjisi ve aksesuarları tek bir mağazada buluşturan bir alışveriş deneyimini.</p>
    </section>
    <section class="section">
      <h2 class="section-title">Nasıl yapıldı?</h2>
      <p>Arayüz Nuxt ve Vue ile, katalog servisi Express ile yazıldı. Kullanıcı verileri Firebase üzerinde tutulacak biçimde tasarlandı.</p>
    </section>
    <section class="section">
      <h2 class="section-title">Görseller</h2>
      <p>Fotoğraflar Unsplash, Pexels, Wikimedia Commons ve rawpixel üzerinde özgür lisansla paylaşılmıştır; Tesla'nın kendi sitesinden alınmamıştır. Fotoğrafçılar ve lisanslar <NuxtLink to="/credits">görsel kaynakları</NuxtLink> sayfasındadır. Tesla adı ve model adları sahiplerine aittir. Harita verisi OpenStreetMap katkıcılarına aittir.</p>
    </section>
  </article>
</template>
