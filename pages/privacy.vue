<script setup lang="ts">
useSeoMeta({ title: 'Gizlilik ve Mevzuat', description: 'Hangi bilgileri neden tuttuğumuzu burada açıklıyoruz.', ogTitle: 'Gizlilik ve Mevzuat | Tesla', ogDescription: 'Hangi bilgileri neden tuttuğumuzu burada açıklıyoruz.' })
</script>

<template>
  <article class="container container-narrow">
    <h1 class="page-title">Gizlilik ve Mevzuat</h1>
    <p class="page-lead">Hangi bilgileri neden tuttuğumuzu burada açıklıyoruz.</p>
    <section class="section">
      <h2 class="section-title">Topladığımız bilgiler</h2>
      <p>Hesap oluşturduğunuzda ad ve e-posta; alışverişte adres, sepet ve sipariş bilgileri saklanır. Test sürüşü randevusunda verdiğiniz ad, e-posta ve telefon hesabınıza kaydedilir; randevuyu iptal ettiğinizde silinir.</p>
    </section>
    <section class="section">
      <h2 class="section-title">Ödeme bilgileri</h2>
      <p>Ödeme adımı simülasyondur. Kart numarasının yalnızca son dört hanesi siparişe yazılır; tam numara ve CVC saklanmaz.</p>
    </section>
    <section class="section">
      <h2 class="section-title">Erişim</h2>
      <p>Kayıtlarınıza yalnızca kendi hesabınızla erişilebilir. Ürün yorumlarınız herkese açıktır.</p>
    </section>
    <section class="section">
      <h2 class="section-title">Diğer belgeler</h2>
      <p class="actions"><NuxtLink to="/terms" class="text-link">Kullanım koşulları</NuxtLink><NuxtLink to="/returns" class="text-link">İade ve değişim</NuxtLink><NuxtLink to="/credits" class="text-link">Görsel kaynakları</NuxtLink></p>
    </section>
  </article>
</template>
