# Yol Haritası ve Denetim (22.12.2026)

Kaynak: Web Programlama – Dönem Projesi Gereksinim Belgesi.

## 1. Başlangıç denetimi

| Kalem | Asgari | Başlangıçta | Durum |
| --- | ---: | ---: | --- |
| Sayfa | 15 | 1 (+1 commit edilmemiş) | Eksik |
| Layout | 4 | 1 | Eksik |
| Atom / Molecule / Organism | 15 / 12 / 8 | 4 / 0 / 6 | Eksik |
| Pinia store | 5 | 2 | Eksik |
| Composable | 6 | 1 | Eksik |
| Route middleware | 3 | 0 | Eksik |
| Dinamik / iç içe rota | 4 | 0 | Eksik |
| Express GET ucu | 12 | 7 | Eksik |
| Ürün / kategori / marka | 100 / 10 / 8 | 24 / 9 / 2 | Eksik |
| Firebase koleksiyonu | 4 | 0 | Eksik |
| Doğrulamalı form | 4 | 0 (test sürüşü formu taslak) | Eksik |
| Commit | 50 | 13 | Eksik |

### Bulunan hatalar
1. `nuxt build` başarısız: `routeRules` içindeki 6 prerender sayfası yok.
2. `drive.vue` ve `testDrive.ts` strict tip kontrolünden geçmiyor.
3. Kataloğun kaynağı `.ts`; belge `.json` istiyor.
4. Arayüz `sortBy` gönderiyor, API `sort` bekliyor: sıralama hiç çalışmaz.
5. Sepet deposu `localStorage`'ı kurulumda okuyor: SSR sayfalarında hidrasyon uyuşmazlığı.
6. Fiyatlar USD, kargo eşiği TL.
7. Kökteki `npm install`, `server-api` bağımlılıklarını kurmuyor (temiz kurulumda çalışmayan proje en fazla 50 alır).
8. `public/images` boş; menüdeki bağlantıların çoğu `#`.

## 2. Aşamalar

- [x] **A. Hazırlık:** denetim, tip hataları, tek komutla kurulum
- [x] **B. Veri:** JSON katalog, Express uçları, filtre/sıralama/sayfalama
- [x] **C. Arayüz kütüphanesi:** özgün SVG görseller, atom ve molecule bileşenleri
- [x] **D. Durum ve kullanıcı verisi:** store'lar, composable'lar, Firebase, güvenlik kuralları, middleware
- [x] **E. Alışveriş (SSR):** ana sayfa, mağaza, kategori, seri, arama, ürün, kampanya, araç
- [x] **F. Statik (SSG):** hakkımızda, SSS, iletişim, gizlilik, iade, kullanım koşulları
- [x] **G. Kullanıcı (CSR):** sepet, ödeme adımları, giriş/kayıt/şifre, hesap
- [x] **H. Kalite:** testler, build/generate, hidrasyon, responsive
- [x] **I. Belgeler:** README, AI-LOG, rapor taslağı
- [x] **J. Son gözden geçirme:** Tesla adları, gerçek harita, test sürüşü, konum ve karşılaştırma sayfaları
- [x] **K. Fotoğraflar:** çizimler özgür lisanslı fotoğraflarla değiştirildi, kaynak sayfası eklendi
- [x] **L. Firebase:** proje, e-posta ile giriş, Firestore ve kurallar kuruldu; kayıttan siparişe akış gerçek veritabanında denendi
- [x] **M. Nuxt 3:** sürüm ve klasör yapısı gereksinim belgesine uyduruldu
- [x] **N. Randevular:** test sürüşü randevuları Firestore'a kaydediliyor, hesapta listeleniyor ve iptal edilebiliyor
- [x] **O. Tasarım uyumu:** yazı tipi, renk, düğme, menü, hero, karusel ve model sayfaları Tesla'nın Türkiye sitesinden alınan ölçülere uyduruldu
- [x] **P. Bölüm bölüm eşleştirme:** Powerwall, Megapack, araç, evde şarj, kategori ve ürün sayfaları Tesla'daki karşılıklarının bölüm sırasına ve ölçülerine göre yeniden kuruldu
- [x] **R. Sayfa sayfa karşılaştırma:** fazla bölümler kaldırıldı, eksik sayfa ve bölümler eklendi; başlıklar, ürün adları ve yazı boyutları Tesla'dakiyle eşleştirildi
- [x] **S. Son denetim:** gereksinim belgesinin kontrol listesi temiz bir kurulumda baştan sona doğrulandı
- [x] **T. Güncel araç fotoğrafları:** eski kasa ve Tesla olmayan araç fotoğrafları özgür lisanslı, yeni kasa Tesla fotoğraflarıyla değiştirildi
- [x] **U. İkinci sayfa karşılaştırması:** sürüm sekmeleri, Supercharger, Öğren ve Güncellemeleri Al sayfaları, donanım karşılaştırması, envanter süzgeçleri, yeni menü ve logo yazısı

## 3. Öğrencinin yapması gerekenler

- [x] Marka kararı: öğretim üyesi Tesla adının kalmasını istedi (22.12.2026)
- [ ] `AI-LOG.md` ve `docs/RAPOR.md` içindeki taslak öğrenci notlarını okuyup kendi cümleleriyle düzeltmek
- [x] Nuxt sürümü: belge Nuxt 3 istediği için proje Nuxt 3.21 sürümüne geçirildi
- [x] Firebase projesini açmak ve `.env` dosyasını doldurmak
- [ ] Demo videosu (3–5 dk) ve raporun kendi cümleleriyle tamamlanması
- [ ] Savunma hazırlığı: her katmandan bir dosyayı açıklayabilmek
