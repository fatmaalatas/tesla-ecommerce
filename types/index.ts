// ==========================================
// Tesla E-Ticaret Klonu - TypeScript Tipleri
// ==========================================

// 1. Product
export interface ProductSpec {
  name: string
  value: string
}

export interface ProductOption {
  name: string
  values: string[]
}

export interface Product {
  id: string
  title: string
  slug: string
  description: string
  price: number
  originalPrice?: number
  currency: string
  images: string[]
  categoryId: string
  collectionId: string
  /** Kategori sayfasındaki alt bölüm, örneğin “İç Mekan”. */
  section?: string
  inStock: boolean
  stockCount: number
  specs?: ProductSpec[]
  options?: ProductOption[]
  rating: number
  reviewCount: number
  tags: string[]
  isNew?: boolean
  isFeatured?: boolean
  /** "En Çok Satanlar" listesindeki sıra. */
  featuredRank?: number
  createdAt: string
  updatedAt?: string
}

// 2. Category
export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  icon?: string
  productCount: number
  featured?: boolean
  sections?: string[]
}

// 3. Collection
export interface Collection {
  id: string
  name: string
  slug: string
  description: string
  bannerImage: string
  productCount: number
  featured?: boolean
}

// 4. CartItem
export interface CartItemOption {
  name: string
  value: string
}

export interface CartItem {
  id: string
  productId: string
  product: Product
  quantity: number
  /** Seçilen renge ait görsel */
  image: string
  selectedOptions?: CartItemOption[]
  price: number
  total: number
}

// 5. Order
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'
export type PaymentMethod = 'credit_card' | 'cash_on_delivery'

export interface Order {
  id: string
  userId: string
  orderNumber: string
  items: CartItem[]
  shippingAddress: Address
  billingAddress: Address
  status: OrderStatus
  paymentStatus: PaymentStatus
  paymentMethod: PaymentMethod
  /** Kart numarasının yalnızca son dört hanesi saklanır. */
  cardLast4?: string
  shippingMethod: ShippingMethodId
  subtotal: number
  discount: number
  couponCode?: string
  tax: number
  shippingCost: number
  total: number
  trackingNumber?: string
  notes?: string
  createdAt: string
  updatedAt?: string
}

// 6. User
export type UserRole = 'user' | 'admin'

export interface User {
  uid: string
  email: string
  displayName: string
  photoURL?: string
  phoneNumber?: string
  role: UserRole
  createdAt: string
  updatedAt?: string
}

// 7. Address
export interface Address {
  id: string
  userId: string
  title: string
  fullName: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
  isDefault: boolean
}

// 8. Review
export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  title: string
  comment: string
  verifiedPurchase: boolean
  createdAt: string
}

// 9. Campaign
export type DiscountType = 'percentage' | 'fixed'

export interface Campaign {
  id: string
  title: string
  slug: string
  description: string
  discountType: DiscountType
  discountValue: number
  code: string
  /** Doluysa indirim yalnızca bu kategorideki ürünlere uygulanır. */
  categoryId?: string
  minSpend?: number
  startDate: string
  endDate: string
  isActive: boolean
  bannerImage?: string
}

// 10. Banner
export type BannerPosition = 'hero' | 'category' | 'promo'

export interface Banner {
  id: string
  title: string
  subtitle?: string
  ctaText?: string
  ctaLink?: string
  imageUrl: string
  mobileImageUrl?: string
  position: BannerPosition
  order: number
  isActive: boolean
}

// 11. ApiResponse
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
  statusCode?: number
}

// 12. PaginatedResponse
export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

// Yardımcı Katalog Filtreleme ve Sıralama Tipleri
export type ProductSortOption = 'price_asc' | 'price_desc' | 'rating' | 'newest' | 'popular'

export interface CatalogFilterParams {
  category?: string
  collection?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  discounted?: boolean
  sort?: ProductSortOption
  page?: number
  limit?: number
  search?: string
}

export interface FacetOption {
  id: string
  name: string
  count: number
}

export interface CatalogFacets {
  categories: FacetOption[]
  collections: FacetOption[]
  minPrice: number
  maxPrice: number
}

export interface ProductListResponse extends PaginatedResponse<Product> {
  facets: CatalogFacets
}

// 13. Arama önerisi
export interface SearchSuggestion {
  type: 'product' | 'category' | 'collection'
  label: string
  href: string
}

// 14. Araç / enerji ürünü tanıtım verisi
export type VehicleKind = 'vehicle' | 'energy'
export type VehicleBody = 'sedan' | 'suv' | 'roadster' | 'truck' | 'battery'

export interface Vehicle {
  id: string
  slug: string
  name: string
  kind: VehicleKind
  body: VehicleBody
  tagline: string
  description: string
  basePrice: number
  colors: string[]
  specs: ProductSpec[]
  image: string
  sceneImage: string
}

// 15. Konum
export type LocationType = 'store' | 'service' | 'charger'

export interface StoreLocation {
  id: string
  name: string
  city: string
  district: string
  type: LocationType
  address: string
  hours: string
  lat: number
  lng: number
}

// 16. Kargo
export type ShippingMethodId = 'standard' | 'express' | 'pickup'

export interface ShippingMethod {
  id: ShippingMethodId
  name: string
  description: string
  price: number
}

// 17. Sepet toplamları
export interface CartTotals {
  subtotal: number
  discount: number
  shippingCost: number
  tax: number
  total: number
}

// 18. Bildirim
export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  type: ToastType
  message: string
}

// 19. Fotoğraf kaynağı
export interface ImageCredit {
  files: string[]
  title: string
  author: string
  url: string
  license: string
  licenseUrl: string
}

// 20. Test sürüşü randevusu
export interface Appointment {
  id: string
  userId: string
  code: string
  vehicleName: string
  storeName: string
  storeAddress: string
  /** YYYY-AA-GG */
  date: string
  time: string
  fullName: string
  email: string
  phone: string
  createdAt: string
}

// 21. Model sayfasının anlatım bölümleri
export interface StoryLink {
  label: string
  href: string
}
export interface StoryItem {
  title: string
  text: string
  image?: string
  video?: string
  link?: StoryLink
  /** Kaydırmalı kartta ikinci bağlantı. */
  more?: StoryLink
}
export interface StoryStat {
  value: string
  unit?: string
  label: string
  /** Değer yerine çizim gösterilecekse. */
  icon?: 'globe'
}
/** Sütun grafikteki bir öbek: her değer, aynı sıradaki seriye aittir. */
export interface BarGroup {
  name: string
  values: { value: number, label: string }[]
}
/** Görselin altındaki maddelerin dizilişi. */
export type StoryLayout = 'columns' | 'cards' | 'rail'
export type StoryBlock =
  | { type: 'stats', items: StoryStat[] }
  | { type: 'media', id?: string, title: string, text: string, image: string, video?: string, alt?: string, shape?: 'strip' | 'half' | 'full', layout?: StoryLayout, items?: StoryItem[], stats?: StoryStat[], /** Açıklamanın sonundaki metin bağlantısı. */ link?: StoryLink, actions?: StoryLink[] }
  | { type: 'updates', id: string, title: string }
  | { type: 'notes', items: string[] }
  | { type: 'split', title: string, text: string, image: string, video?: string, reverse?: boolean }
  | { type: 'banner', title: string, text?: string, image: string, align: 'top' | 'bottom' }
  | { type: 'tabs', title: string, items: StoryItem[] }
  | { type: 'accordion', title: string, items: StoryItem[] }
  | { type: 'questions', title: string, items: StoryItem[] }
  | { type: 'bars', title: string, text: string, series: string[], groups: BarGroup[], /** Eksenin en büyük değeri. */ max: number }
  | { type: 'text', title: string, text: string, /** Başlık, görselli bölümlerdeki boyutta yazılsın mı? */ large?: boolean }
  | { type: 'app', title: string, text: string, items: StoryItem[] }

export interface SpecGroup {
  title: string
  specs: ProductSpec[]
}
export interface SpecTab {
  name: string
  groups: SpecGroup[]
}

/** Model sayfasındaki sürüm sekmesi. `blocks` verilmezse modelin ana anlatımı ve değerleri gösterilir. */
export interface ModelTrim {
  id: string
  name: string
  title?: string
  color?: string
  note?: string
  drive: string
  facts: ProductSpec[]
  blocks?: StoryBlock[]
  specGroups?: SpecGroup[]
}

export interface ModelStory {
  /** Sayfanın zemini: enerji ürünlerinde koyu, araçlarda açık. */
  theme: 'light' | 'dark'
  subtitle?: string
  /** Kapak görseli ekranın tamamını kaplasın mı? */
  tallHero?: boolean
  /** "Model 3'ü Keşfedin" gibi ek alan başlık. */
  exploreTitle?: string
  /** `video` verilirse görsel, videonun kapağı olarak kullanılır. */
  heroImages: { src: string, mobile?: string, focus?: string, video?: string }[]
  blocks: StoryBlock[]
  specGroups: SpecGroup[]
  /** Tanıtım sayfası: geniş aralıklı bölümler; alt çubuk, özellik tablosu ve ürün rafı yok. */
  brochure?: boolean
  actions?: { primary: StoryLink, secondary?: StoryLink }
  /** Özellik tablosunun üstündeki sürüm sekmeleri; verilirse `specGroups` yerine geçer. */
  specTabs?: SpecTab[]
  /** Sayfa sonundaki çağrı. `text` verilmezse fotoğrafın üzerinde yalnızca başlık ve kapaktaki düğmeler durur. */
  closing?: { title: string, text?: string, image?: string, action?: StoryLink }
}

// 22. Bilgi formu: alanlar sayfanın veri dosyasında tanımlanır
export type LeadFieldKind = 'text' | 'email' | 'tel' | 'zip' | 'number' | 'select' | 'textarea' | 'checkbox' | 'heading'
export interface LeadField {
  key: string
  label: string
  /** Varsayılan: `text`. `heading` yalnızca ara başlık yazar. */
  kind?: LeadFieldKind
  options?: string[]
  /** Zorunlu olmayan alanlarda `true`. */
  optional?: boolean
  autocomplete?: string
  /** Satırın tamamını kaplasın mı? */
  wide?: boolean
}
export interface LeadFormConfig {
  title: string
  text?: string
  submit?: string
  /** Başlık, büyük bölümlerdeki boyutta yazılsın mı? */
  large?: boolean
  fields: LeadField[]
}

// 23. Yalnızca kapak, anlatım bölümleri ve formdan oluşan tanıtım sayfası
export interface BrochurePage {
  title: string
  subtitle?: string
  description: string
  image: string
  video?: string
  actions?: StoryLink[]
  facts?: StoryStat[]
  blocks: StoryBlock[]
  /** Başlıkların bir boy küçük yazıldığı sayfalar (enerji, şarj iş ortakları). */
  compact?: boolean
  form?: LeadFormConfig
  closing?: { title: string, text?: string, image: string, actions: StoryLink[] }
}

// 24. Kaporta atölyesi ve kurulum uzmanı
export type PartnerKind = 'body-center' | 'body-shop' | 'installer'
export interface ServicePartner {
  id: string
  name: string
  kind: PartnerKind
  city: string
  district: string
  address: string
  services: string[]
  lat: number
  lng: number
}

// Kendin Tasarla sayfası
export interface DesignChoice { id: string, name: string, price: number, image?: string }
/** `color` görsel dosyasının adını, `swatch` düğmenin rengini seçer. */
export interface DesignPaint { id: string, name: string, price: number, color: string }
export interface DesignMedia { image: string, video?: string }
export interface DesignFeature extends DesignMedia { id: 'exterior' | 'interior' | 'tech' | 'comfort', label: string, tab: string, items: string[] }
export interface DesignFacts { range?: string, speed?: string, accel?: string }

export interface DesignTrim {
  id: string
  /** Aynı kartta toplanan sürümler: Premium'un arkadan ve dört çeker seçenekleri gibi. */
  group: string
  badge?: string
  note: string
  choice?: string
  engine: string
  /** Vergiler hariç, giriş sürümüne eklenen tutar. */
  price: number
  /** Özel Tüketim Vergisi oranı. */
  taxRate: number
  facts: DesignFacts
  /** Jant seçimine göre değişen menzil. */
  rangeByWheel?: Record<string, string>
  paints: DesignPaint[]
  wheels: DesignChoice[]
  cabins: DesignChoice[]
  /** Özellik penceresinin "Genel Bakış" sekmesi. */
  overview: DesignMedia
  features: DesignFeature[]
}

export interface CarQuote { vehicle: number, exciseTax: number, fee: number, vat: number, total: number }
export interface FuelInput { consumption: number, distance: number, fuelPrice: number, electricityPrice: number }
