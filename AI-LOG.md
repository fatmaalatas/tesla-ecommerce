# Yapay Zeka Kullanım Günlüğü (AI-LOG)

> Kayıt 2 ve sonrası Claude Code (Claude Opus 5.6) tarafından, yaptığı işin dökümü olarak yazıldı.
> **Öğrenci notu** satırlarını öğrenci, kodu inceledikten sonra kendi cümleleriyle doldurmalıdır.

## Kayıt 1 - Proje Kurulumu ve Kural Dosyası
- **Tarih:** 18.12.2026
- **Araç:** Gemini
- **Amaç:** Nuxt 3, Pinia ve yerel Express API iskeletinin kurulması, `AGENTS.md` dosyasının hazırlanması.
- **Değerlendirme ve Düzeltmeler:** PowerShell `ExecutionPolicy` engeli `RemoteSigned` izni ile aşıldı, paket kurulumları doğrulandı.

## 22.12.2026 - Claude Code oturumu
**Ana istem:** "Hocamız e-ticaret sitesi yapmamızı istedi, ben biraz başladım; tüm kontrolleri yap ve yol haritasını oluştur, coding ajanı ol, gereken her şeyi yap."

**İkinci istem:** Görsel, metin ve ikonların orijinal siteden birebir alınması istendi. Araç bunu telif nedeniyle yapmadı; özgün marka, çizim ve metin üretildi.

## Kayıt 2 - Denetim ve yol haritası
- **Araç:** Claude Code
- **Çıktı:** Belge ile kod karşılaştırıldı, eksikler `docs/YOL-HARITASI.md` dosyasına yazıldı.
- **Değerlendirme ve düzeltmeler:** `nuxt build` 6 eksik statik sayfa yüzünden başarısızdı; `sortBy`/`sort` uyuşmazlığı sıralamayı etkisiz bırakıyordu.
- **Öğrenci notu:** _(doldurulacak)_

## Kayıt 3 - Express API ve JSON katalog
- **Araç:** Claude Code
- **Çıktı:** 104 ürün, 10 kategori, 8 seri ve GET uçları.
- **Değerlendirme ve düzeltmeler:** Eski veri `.ts` ve USD idi; `.json` ve TL'ye geçildi. Geçersiz sıralama ve sayı parametreleri 400 döndürüyor.
- **Öğrenci notu:** _(doldurulacak)_

## Kayıt 4 - Özgün görseller
- **Araç:** Claude Code
- **Çıktı:** 327 SVG, `scripts/generate-images.mjs` ile üretildi.
- **Değerlendirme ve düzeltmeler:** İlk çizimler tarayıcıda gözle kontrol edildi; pikap çizimi özgün bir gövdeyle değiştirildi.
- **Öğrenci notu:** _(doldurulacak)_

## Kayıt 5 - Atom ve molecule bileşenleri
- **Araç:** Claude Code
- **Çıktı:** 16 atom, 21 molecule.
- **Değerlendirme ve düzeltmeler:** Betik, silinen klasör yüzünden yarıda kaldı ve kalan kısmı yeniden çalıştırıldı.
- **Öğrenci notu:** _(doldurulacak)_

## Kayıt 6 - Kullanıcı verisi katmanı
- **Araç:** Claude Code
- **Çıktı:** `UserBackend` arayüzü; Firebase ve demo uygulaması.
- **Değerlendirme ve düzeltmeler:** Anahtar olmadan da projenin açılması için demo modu eklendi. Güvenli kimlik doğrulama yerine geçmez.
- **Öğrenci notu:** _(doldurulacak)_

## Kayıt 7 - Sepet ve kupon
- **Araç:** Claude Code
- **Çıktı:** Toplamlar saf fonksiyonlarla hesaplanıyor, misafir sepeti girişte birleşiyor.
- **Değerlendirme ve düzeltmeler:** Eski store `localStorage`'ı kurulumda okuyordu; SSR uyuşmazlığı yaratacağı için değiştirildi.
- **Öğrenci notu:** _(doldurulacak)_

## Kayıt 8 - Sayfalar ve render modları
- **Araç:** Claude Code
- **Çıktı:** SSR, SSG ve CSR dağılımı `routeRules` ile tanımlandı.
- **Değerlendirme ve düzeltmeler:** CSR sayfalarının başlığı '| VOLTA' görünüyordu, başlık şablonu düzeltildi.
- **Öğrenci notu:** _(doldurulacak)_

## Kayıt 9 - Hidrasyon hatası
- **Araç:** Claude Code
- **Çıktı:** Giriş yapılmışken kategori sayfasında uyuşmazlık bulundu.
- **Değerlendirme ve düzeltmeler:** İlk çözüm (`app:mounted`) hatalıydı: asenkron sayfalardan önce çalışıyordu. `onNuxtReady` ile düzeltildi ve tarayıcıda doğrulandı.
- **Öğrenci notu:** _(doldurulacak)_

## Kayıt 10 - Ödeme akışı
- **Araç:** Claude Code
- **Çıktı:** Adres, kargo, ödeme, onay adımları.
- **Değerlendirme ve düzeltmeler:** Tarayıcıda baştan sona denendi. Hatalı kart reddedildi; kartın yalnızca son 4 hanesi saklanıyor.
- **Öğrenci notu:** _(doldurulacak)_

## Kayıt 11 - Güvenlik kuralları
- **Araç:** Claude Code
- **Çıktı:** `firestore.rules` ve emülatör testleri.
- **Değerlendirme ve düzeltmeler:** Güncel firebase-tools Java 25 istediği için Java 17 destekleyen 14. sürüme sabitlendi. 4 emülatör testi geçti.
- **Öğrenci notu:** _(doldurulacak)_

## Kayıt 12 - Birim testleri ve responsive
- **Araç:** Claude Code
- **Çıktı:** 22 birim testi; sayfalar mobil, tablet ve masaüstünde tarandı.
- **Değerlendirme ve düzeltmeler:** `/drive` mobilde 266 px taşıyordu, ızgara sütunları düzeltildi.
- **Öğrenci notu:** _(doldurulacak)_

## Kayıt 13 - Hedef siteye yaklaştırılan sayfa düzeni
- **Araç:** Claude Code
- **İstem:** "Her şey birebir aynı olsun: logo, ikon, sayfalama."
- **Çıktı:** Tesla'nın düzeni tarayıcıda incelendi; saydam üst menü, tam ekran görsel, kart karuseli, yapışkan model çubuğu, iki sütunlu tasarlama sayfası ve sade mağaza kartları VOLTA için sıfırdan yazıldı. Logo, fotoğraf, ikon ve metin kopyalanmadı.
- **Değerlendirme ve düzeltmeler:** Yeni kaydırmalı şerit sayfada yatay taşma yarattı ve düzeltildi. SUV çizimi sedana benzediği için yeniden çizildi.
- **Öğrenci notu:** _(doldurulacak)_

