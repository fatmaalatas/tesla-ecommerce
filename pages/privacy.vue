<script setup lang="ts">
useSeoMeta({ title: 'Gizlilik ve Mevzuat', description: 'Hangi bilgileri neden tuttuğumuzu burada açıklıyoruz.', ogTitle: 'Gizlilik ve Mevzuat | Tesla', ogDescription: 'Hangi bilgileri neden tuttuğumuzu burada açıklıyoruz.' })
</script>

<template>
  <article class="container container-narrow">
    <h1 class="page-title">Gizlilik ve Yasal Hususlar</h1>
    <section class="section">
      <h2 class="section-title">Gizlilik</h2>
      <h3>Gizlilik Bildirimi</h3>
      <p>Hesap oluşturduğunuzda ad ve e-posta; alışverişte adres, sepet ve sipariş bilgileri saklanır. Test sürüşü randevusunda verdiğiniz ad, e-posta ve telefon hesabınıza kaydedilir; randevuyu iptal ettiğinizde silinir.</p>
      <h3>Veri Gizliliği</h3>
      <p>Kayıtlarınıza yalnızca kendi hesabınızla erişilebilir. Ürün yorumlarınız herkese açıktır. Ödeme adımı simülasyondur: kart numarasının yalnızca son dört hanesi siparişe yazılır, tam numara ve CVC saklanmaz.</p>
    </section>
    <section class="section">
      <h2 class="section-title">Yasal Hususlar</h2>
      <p>Siteyi kullanırken geçerli olan koşullar ayrı bir sayfadadır.</p>
      <p class="actions"><NuxtLink to="/terms" class="text-link">Kullanım Şartlarını Okuyun</NuxtLink></p>
    </section>
    <section class="section">
      <h2 class="section-title">Ek Kaynaklar</h2>
      <h3>Fikri Mülkiyet</h3>
      <p>Tesla adı ve model adları sahiplerine aittir. Bu site bir ders ödevidir, Tesla ile bağlantısı yoktur.</p>
      <p class="actions"><NuxtLink to="/credits" class="text-link">Görsel kaynakları</NuxtLink><NuxtLink to="/returns" class="text-link">İade ve değişim</NuxtLink><NuxtLink to="/support" class="text-link">Destek</NuxtLink></p>
    </section>
  </article>
</template>

<style scoped>
h3 { margin-top: 16px; font-size: 17px; font-weight: 500; line-height: 24px; } .actions { display: flex; flex-wrap: wrap; gap: 8px 20px; margin-top: 12px; }
</style>
