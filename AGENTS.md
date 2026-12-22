# AGENTS.md — Tesla E-Ticaret Projesi Kuralları

Bu dosya, projede çalışan tüm yapay zeka kodlama ajanları (Gemini Code Assist, Gemini CLI vb.) ve geliştiriciler için bağlayıcı mimari ve kodlama kurallarını içerir.

## 1. Proje Kapsamı ve Hedef
- **Hedef Site:** Tesla (sayfa kapsamı ve akışlar örnek alınır). Marka ve model adları (Tesla, Model Y vb.) öğretim üyesinin isteğiyle düz metin olarak kullanılır; metinler bu proje için üretilir, fotoğraflar özgür lisanslı kaynaklardan alınır; resmî logo çizimi ve Tesla'nın kendi fotoğrafları kullanılmaz.
- **Katalog Yapısı:** En az 100 ürün, 10 kategori (Şarj, Model S/Model 3/Model X/Model Y/Cybertruck Aksesuarları, Giyim, Yaşam Tarzı, Yedek Parça, Enerji) ve 8 koleksiyon/seri (Model S, Model 3, Model X, Model Y, Cybertruck, Roadster, Tesla Energy, Tesla Apparel).
- **Telif ve Etik:** Gerçek Tesla API'lerine scraping yapmak, orijinal logo veya telifli ürün görsellerini doğrudan kopyalamak YASAKTIR. Tüm katalog verileri yerel JSON dosyalarında simüle edilir; yalnızca özgür lisanslı görseller kullanılır ve her biri `app/data/image-credits.json` içinde kaynağıyla yazılır.

## 2. Zorunlu Teknoloji Yığını
- **Framework:** Nuxt 4 (Nuxt 3'ün devamı; arayüz klasörleri `app/` altındadır; Dosya tabanlı yönlendirme, `layouts/`, `middleware/`, `routeRules`).
- **UI & Mantık:** Vue 3 **Composition API** (`<script setup lang="ts">`). Options API kullanımı KESİNLİKLE YASAKTIR.
- **Dil:** TypeScript (`strict: true`). Açık `any` kullanımı YASAKTIR. Tüm merkezi tip ve arayüzler `types/` klasöründe tutulur (en az 12 tip/arayüz).
- **Durum Yönetimi:** Pinia (`stores/` altında en az 5 store: `auth`, `cart`, `favorites`, `catalog`, `ui`).
- **Yerel Katalog API:** Özel yazılmış **Express.js** sunucusu (`server-api/`, yerel `.json` dosyaları). `json-server` gibi hazır araçlar YASAKTIR. En az 12 GET ucu, filtreleme, sıralama, sayfalama ve CORS desteği zorunludur.
- **Kullanıcı Veritabanı:** Firebase Authentication + Cloud Firestore (`plugins/firebase.client.ts`). En az 4 koleksiyon (`users`, `carts`, `orders`, `favorites`, `addresses`, `reviews`).

## 3. Atomic Design Mimarisi ve Bağımlılık Kuralları
Bileşenler `components/` altında katı bir hiyerarşiyle ayrılır. **Bağımlılık yönü yalnızca yukarı doğrudur** (Atom, Molecule'ü; Molecule, Organism'i içe aktaramaz):

- **`components/atoms/` (Asgari 15 bileşen):**
  - En küçük, tek sorumlu arayüz parçaları (Button, Input, Badge, Icon, Price, Spinner vb.).
  - **KURAL:** Pinia store, composable veya API çağrısı KESİNLİKLE içermez. Yalnızca `props` ve `emits` ile çalışır.
- **`components/molecules/` (Asgari 12 bileşen):**
  - Birden fazla atomun birleşimi (SearchBar, QuantitySelector, FormField, CartItem, Breadcrumb vb.).
  - **KURAL:** Store'a doğrudan erişmez; yalnızca `props` ve `emits` ile iletişim kurar.
- **`components/organisms/` (Asgari 8 bileşen):**
  - Bağımsız arayüz bölümleri (Header, Footer, ProductGrid, FilterSidebar, MiniCart, HeroCarousel, CheckoutSummary vb.).
  - Gerekirse Pinia store ve composable kullanabilir.
- **`layouts/` (Templates — Asgari 4 layout):**
  - `default.vue`, `auth.vue`, `checkout.vue`, `account.vue`.
  - **KURAL:** Veri çekme mantığı içermez; yalnızca sayfa iskeleti ve `<slot />` sağlar.
- **`pages/` (Asgari 15 sayfa, en az 4 dinamik/iç içe rota):**
  - Veriyi `useAsyncData` veya `useFetch` ile çeker, organism'leri bir araya getirir.

## 4. Render Stratejisi (`nuxt.config.ts` -> `routeRules`)
- **SSR (En az 6 sayfa):** `/`, `/category/**`, `/product/**`, `/search`, `/collection/**`, `/campaigns` (SEO ve güncel katalog verisi için).
- **SSG / Prerender (En az 4 sayfa):** `/about`, `/faq`, `/contact`, `/privacy`, `/returns`, `/terms`, `/credits` (Değişmeyen statik içerikler).
- **CSR / `ssr: false` (En az 2 sayfa):** `/cart`, `/checkout`, `/auth/**`, `/account/**` (Kullanıcıya özel Firebase verileri).
- **SEO & Hidrasyon:** Tüm herkese açık sayfalarda `useSeoMeta` / `useHead` kullanılmalıdır. SSR sayfalarında hidrasyon (hydration) hatası olmamalıdır.

## 5. Klasör Yapısı
```text
├── components/
│   ├── atoms/
│   ├── molecules/
│   └── organisms/
├── composables/       # En az 6 composable (useAuth, useCart, useProducts vb.)
├── layouts/           # En az 4 layout
├── middleware/        # En az 3 middleware (auth, guest, cart-not-empty)
├── pages/             # En az 15 sayfa
├── plugins/           # firebase.client.ts
├── stores/            # En az 5 Pinia store
├── types/             # En az 12 TypeScript arayüzü
├── utils/
├── server-api/        # Express sunucusu + data/*.json
├── nuxt.config.ts
├── AGENTS.md
├── AI-LOG.md
└── README.md
```

## 6. Yapay Zeka Ajanı Çalışma Kuralları
1. **Plan Önce, Kod Sonra:** Yeni bir sayfa, store veya karmaşık bir akış (ör. ödeme, filtreleme) yazmadan önce kısa bir uygulama planı sun ve onay bekle.
2. **Güvenlik ve Gizlilik:** `.env` dosyasındaki API anahtarlarını veya Firebase gizli bilgilerini koda gömme; her zaman `runtimeConfig` kullan ve `.env.example` dosyasını güncel tut.
3. **Hata ve Yükleme Durumları:** Veri çeken her sayfada yükleme (skeleton/spinner), hata ve boş durum (empty state) ekranlarını ekle.
4. **Responsive Tasarım:** Tüm bileşenler mobil, tablet ve masaüstü kırılımlarına uyumlu olmalıdır.
5. **Doğrulama:** Önerilen her kod değişikliği TypeScript strict kontrollerinden ve `nuxt build` / `nuxt generate` süreçlerinden hatasız geçecek şekilde yazılmalıdır.
6. **Küçük Adımlar:** Devasa tek seferlik değişiklikler yerine, anlamlı ve test edilebilir küçük parçalar halinde ilerle (en az 50 anlamlı commit hedefi için).

## 7. İsimlendirme
- Bileşenler PascalCase ve en az iki sözcük (`ProductCard.vue`); temel atomlar `Base` ile başlar.
- Composable'lar `use` ile, store'lar `use...Store` ile başlar. Tipler tekil PascalCase'dir.
- Kod İngilizce, arayüz metni ve açıklamalar Türkçedir.

## 8. Yapılmaması Gerekenler
- Başka bir sitenin logosunu, görselini, ikonunu veya metnini kopyalamak.
- `any`, Options API, `json-server` kullanmak.
- Atom veya molecule içinde store, composable veya API çağrısı yapmak.
- `localStorage` veya oturumu hidrasyondan önce okumak (bkz. `session.client.ts`).
- Kart numarası, CVC veya parola saklamak; `.env` dosyasını commit etmek.
