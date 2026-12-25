# Kısa Rapor

**Fatma Alataş - 230101014** · Tesla sitesini örnek alan e-ticaret ön yüzü (Nuxt 3, Pinia, Express, Firebase)

> Bu rapor, öğrencinin isteğiyle Claude Code tarafından proje kayıtlarına (`AI-LOG.md`, commit geçmişi) dayanarak yazılmıştır.

## Karşılaşılan zorluklar

- **Hidrasyon:** Sunucu, tarayıcıdaki sepeti ve oturumu bilmez. İlk çizim ile sunucunun HTML'i farklı olunca hata çıktı. Bu bilgiler hidrasyon bittikten sonra yüklenerek giderildi (`plugins/session.client.ts`).
- **İki veri kaynağı:** Katalog Express'ten, kullanıcı verisi Firestore'dan gelir. `UserBackend` arayüzü bileşenleri Firebase ayrıntısından ayırır; Firebase ayarı yoksa site demo modunda çalışır.
- **Zamanlama hataları:** Giriş, profil yüklenmeden tamamlanmış sayılıyor ve kullanıcı yeniden giriş sayfasına dönüyordu. Demo modu anında yanıt verdiği için hata ancak gerçek Firebase ile görüldü.
- **Hedef siteye benzerlik:** Sayfalar tek tek karşılaştırıldı; yazı tipi, ölçüler, menüler ve videolar aşamalı olarak düzeltildi. Sayfaları bölüm bileşenlerine ayırmak, benzer model sayfalarını yalnızca veriyle kurmayı sağladı.
- **Harita:** Leaflet yalnızca tarayıcıda çalıştığı için sayfa açıldıktan sonra yüklenir.
- **Sürüm uyumu:** Proje gereksinim belgesine uyması için Nuxt 3'e taşındı.
- **Performans:** Hız için yapılan değişiklikler başka yerleri bozabildi (ilk tıklamada açılmayan pencereler, siyah kalan videolar). Her değişiklikten sonra sayfalar yeniden denendi.

## Yapay zekanın katkısı

Kullanılan araçlar Gemini (ilk iskelet ve kural dosyası) ve Claude Code'dur. Denetim ve yol haritası, kodun büyük bölümü, örnek katalog verisi (104 ürün), testler ve belgeler yapay zeka ile üretildi. Hedef, kapsam ve düzeltme istekleri öğrenciden geldi; ekran görüntüleriyle bildirilen farklar ve hatalar sırayla giderildi. İstemler ve sonuçları `AI-LOG.md` dosyasındadır; kurallar `AGENTS.md` dosyasındadır.

Kontrol araçları: TypeScript strict denetimi, 38 birim testi (Vitest), `nuxt build` / `nuxt generate`, tarayıcıda sayfa gezme, erişilebilirlik taraması ve Lighthouse.

## Yapay zekanın yetersiz kaldığı noktalar

- İlk hidrasyon çözümü hatalıydı, tarayıcı testinde yakalandı.
- Toplu ad değiştirme bazı başlıkları bozdu ("Model Seçin" → "Vegaeçin"); ekranda görülüp düzeltildi.
- Hedef siteye benzerlik ilk denemelerde yetersizdi; farklar öğrencinin karşılaştırmalarıyla defalarca geri bildirildi.
- Derlemenin hatasız olması yeterli değildi: sıralama parametresi uyuşmazlığı gibi sessiz hatalar ancak arayüz ile API birlikte denenince görüldü.

## Bilinen eksikler

- Sipariş tutarı tarayıcıda hesaplanıyor; gerçek bir sitede fiyat ve stok sunucuda doğrulanmalıdır.
- Ödeme ve kargo simülasyondur.
- Canlı yayın ve çoklu dil desteği yapılmadı.
- Mobil Lighthouse performans puanı bazı sayfalarda 80'in altındadır (77-86); masaüstünde 96-98'dir.
