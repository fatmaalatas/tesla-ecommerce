# Tesla: Elektrikli Araç Mağazası

Web Programlama dersi dönem projesi. Nuxt 3, Vue 3, TypeScript, Pinia, Express ve Firebase ile yazılmış, uçtan uca çalışan bir e-ticaret ön yüzü.

**Hedef site:** Tesla (araç tanıtımı + aksesuar mağazası). Araç, enerji ve mağaza bölümlerini birleştirdiği için sayfa ve akış çeşitliliği yüksektir.
**Yaklaşım:** Sayfa kapsamı, düzen ve akışlar Tesla'nın sitesi örnek alınarak sıfırdan yazıldı. Tesla ve model adları, öğretim üyesinin isteğiyle düz metin olarak kullanılır. Bölüm başlıkları, düğme ve ürün adları ile teknik değerler Tesla'nın Türkiye sitesini izler; açıklama metinleri, yorumlar ve diğer katalog verileri bu proje için yazıldı. Fotoğraflar Tesla'nın sitesinden değil, özgür lisanslı kaynaklardan (Unsplash, Pexels, Wikimedia Commons, rawpixel) alındı; fotoğrafçı ve lisans listesi `/credits` sayfasındadır. Bazı araç görselleri bu fotoğraflardan kesilip renklendirildi veya başka bir manzaraya yerleştirildi; yapılan işlem aynı sayfada belirtilir. Mağaza ürünlerindeki fotoğraflar temsilîdir.

> Bu bir ders ödevidir. Tesla ile bağlantısı yoktur, fiyatlar ve özellikler örnektir, gerçek satış yapılmaz.

## Kurulum

Gerekli: Node.js 22 veya üzeri.

```bash
npm install      # server-api bağımlılıklarını da kurar
npm run api      # 1. terminal: katalog API'si, http://localhost:3001/api
npm run dev      # 2. terminal: site, http://localhost:3000
```

`.env` olmadan site **demo modunda** açılır: hesap, sepet ve siparişler yalnızca tarayıcıda (localStorage) tutulur.

### Firebase'i bağlama
1. Firebase konsolunda proje açın; Authentication > E-posta/Parola ve Cloud Firestore'u etkinleştirin.
2. `.env.example` dosyasını `.env` olarak kopyalayıp web uygulaması ayarlarını girin.
3. `firestore.rules` içeriğini Firestore > Rules bölümünde yayınlayın.
4. `SEED_EMAIL` ve `SEED_PASSWORD` değerlerini belirleyip `npm run seed` ile test kullanıcısı ve örnek sipariş oluşturun.

`.env` depoya eklenmez; başka bir bilgisayarda dosyayı yeniden oluşturmak gerekir. `npm run dev` bu dosyayı kendisi okur. Derlenmiş site şöyle açılır: `node --env-file=.env .output/server/index.mjs`

### Harita
`/drive`, `/locations`, `/trips` ve `/support/body-shop-support` sayfaları Leaflet ile OpenStreetMap haritası gösterir; API anahtarı gerekmez, internet bağlantısı gerekir. Harita açılmazsa konum listeden seçilebilir.

## Komutlar

| Komut | İşlev |
| --- | --- |
| `npm run build` / `npm run generate` | Üretim derlemesi / statik çıktı (`generate` sırasında API açık olmalı) |
| `npm run typecheck` | Arayüz ve API için strict tip kontrolü |
| `npm test` | Birim testleri |
| `npm run test:rules` | Firebase kodu ve güvenlik kuralları, yerel emülatörde (Java 17+) |
| `npm --prefix server-api run data` | Örnek JSON kataloğunu yeniden üretir |

## Klasör yapısı

Gereksinim belgesindeki yapı izlenir: arayüz klasörleri proje kökündedir.

```text
components/{atoms,molecules,organisms}   Atomic Design katmanları
layouts          Şablonlar: default, auth, checkout, account
pages            Rotalar
stores           Pinia: auth, cart, favorites, catalog, account, ui
composables      useApi, useAuth, useCart, useProducts, useFavorites, useFormValidation, useDebounce, useToast, useShopArea, useTheme
middleware       auth, guest, cart-not-empty
services         Kullanıcı verisi: ortak arayüz, Firebase ve demo uygulamaları
plugins          firebase.client.ts, session.client.ts
types            Merkezi tipler (API de aynı dosyayı kullanır)
server-api       Express API ve src/data/*.json
tests            Vitest testleri
server/plugins   Üretimde HTML yanıtını sıkıştırır
```

## Sayfalar ve render modları

| Mod | Sayfalar | Gerekçe |
| --- | --- | --- |
| SSR | `/`, `/shop`, `/category/[slug]`, `/collection`, `/collection/[slug]`, `/product/[id]`, `/search`, `/campaigns`, `/campaigns/[slug]`, `/models/[slug]`, `/design/[slug]`, `/compare`, `/inventory`, `/locations`, `/trips`, `/support/body-shop-support`, `/support/certified-installers` | Arama motorları içeriği görmeli; fiyat, stok ve kampanya değişebilir |
| SSG | `/charging`, `/home-charging`, `/supercharger`, `/supercharger-for-business`, `/destination-charging`, `/charging-partners`, `/energy_partner-with-tesla`, `/utilities`, `/commercial`, `/fleet`, `/we-robot`, `/tesla-assisted-driving/safety`, `/certified-pre-owned`, `/careers`, `/events`, `/investor-relations`, `/support`, `/support/meet-your-tesla`, `/learn`, `/updates`, `/about`, `/faq`, `/contact`, `/privacy`, `/returns`, `/terms`, `/credits` | İçerik nadiren değişir, HTML derlemede üretilir |
| CSR | `/cart`, `/checkout/{address,shipping,payment}`, `/checkout/success/[id]`, `/auth/{login,register,forgot-password}`, `/account` ve alt sayfaları (`orders`, `orders/[id]`, `addresses`, `favorites`, `reviews`, `appointments`), `/drive` | Kullanıcıya özel; sunucu oturumu bilmez. `/drive` tarih listesini kullanıcının gününe göre üretir |

**Pencereler:** mini sepet, mobil menü, mobil filtre, arama, giriş, adres ekle/düzenle, hızlı önizleme, bildirim. **Sistem:** 404 ve genel hata (`error.vue`).

## Bonus çalışmalar

- **Birim testleri:** Vitest ile 38 test (fiyat, sepet, katalog, doğrulama, rota, tema kontrastı). `npm test` ile çalışır.
- **Karanlık tema:** Alt bilgideki veya mobil menüdeki düğmeyle açılır. Seçim çerezde saklanır; sunucu sayfayı doğru renkte ürettiği için açılışta beyaz ekran görünmez.
- **Lighthouse (üretim derlemesi, yerel bilgisayar):** ana sayfa, mağaza, Model Y ve ürün sayfasında masaüstü performansı 96–98, mobil 77–86; erişilebilirlik, en iyi uygulamalar ve SEO 100. Mobilde ana sayfa dışındaki üç sayfa 77–78 aldı.
- **Erişilebilirlik:** 34 sayfa, açık ve karanlık temada axe ile WCAG 2.1 A/AA kurallarına göre denetlendi; otomatik denetimde hata çıkmadı.
- **Yapılmayanlar:** Canlı yayın ve çoklu dil.

## API uçları (GET)

`/health`, `/products`*, `/products/featured`, `/products/:id`, `/products/:id/related`, `/products/:id/reviews`*, `/categories`, `/categories/:slug`, `/collections`, `/collections/:slug`, `/campaigns`, `/campaigns/:slug`, `/search`*, `/search/suggestions`, `/banners`, `/vehicles`, `/vehicles/:slug`, `/locations`, `/partners`

\* Sayfalama destekler. `/products` ve `/search` ayrıca `category`, `collection`, `minPrice`, `maxPrice`, `inStock`, `discounted`, `sort` alır. Hatalar `{ success, error, message, statusCode }` biçimindedir.

## Firestore koleksiyonları

`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`, `appointments`. Kullanıcı yalnızca kendi kaydına erişir, rolünü yükseltemez ve verilmiş siparişi değiştiremez; test sürüşü randevusunu iptal edebilir ama değiştiremez; yorumlar herkese açıktır.

## Kısa bilgiler

- **Marka:** Tesla tek markalı bir mağaza olduğu için belgedeki 8 marka yerine 8 ürün serisi vardır (`/collection`); API ucu, sayfası ve filtresi marka gibi çalışır.
- **Örnek veri:** 104 ürün, 10 kategori, 8 seri, 5 kampanya. Test kullanıcısı ve örnek sipariş `npm run seed` ile oluşur.
- **Sayfalama:** kategori sayfası önce Tesla'daki gibi alt bölümlerle açılır; "Tüm Ürünleri Listele", sıralama veya filtre seçilince sayfalı liste gelir.

## Bilinen eksikler

- Sipariş tutarı istemcide hesaplanır; gerçek bir sitede fiyat ve stok sunucuda doğrulanmalıdır.
- Ödeme, kargo ve iletişim formu simülasyondur. Test sürüşü randevusu hesaba kaydedilir ama mağazaya iletilmez; aynı saatin iki kez alınması engellenmez.
- Trip Planner mesafeyi kuş uçuşundan tahmin eder; gerçek yol verisi kullanmaz. Tamirhaneler, kurulum uzmanları, etkinlikler ve iş ilanları örnektir; kurumsal formlar gönderilmez.
- Kullanıcı yorumları, listelerdeki ortalama puanı değiştirmez.
- Demo modu güvenli bir kimlik sistemi değildir; yalnızca yerel deneme içindir.
