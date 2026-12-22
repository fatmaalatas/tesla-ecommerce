import { vehicleImage } from '~/utils/vehicles'

export interface NavLink { label: string, href: string }
export interface NavCard { label: string, image: string, links: NavLink[] }
export interface NavGroup { id: string, name: string, links: NavLink[], cards?: NavCard[] }
export interface CarouselSlide { title: string, image: string, primaryCta: NavLink, secondaryCta?: NavLink, tag?: string, subtitle?: string }

const model = (label: string, slug: string): NavCard => ({
  label, image: vehicleImage(slug, slug === 'cybertruck' ? 'silver' : slug === 'roadster' ? 'red' : 'white'),
  links: [{ label: 'İncele', href: `/models/${slug}` }, { label: 'Şimdi Tasarla', href: `/design/${slug}` }]
})
const category = (label: string, slug: string): NavCard => ({
  label, image: `/images/categories/${slug}.webp`, links: [{ label: 'Ürünleri gör', href: `/category/${slug}` }]
})

/** `links` mobil menüde tamamı, masaüstünde kartlarda yer almayanlar olarak gösterilir. */
export const navGroups: NavGroup[] = [
  {
    id: 'modeller', name: 'Araçlar',
    cards: [model('Model Y', 'model-y'), model('Model 3', 'model-3'), model('Model S', 'model-s'), model('Model X', 'model-x'), model('Cybertruck', 'cybertruck'), model('Roadster', 'roadster')],
    links: [
      { label: 'Model Y', href: '/models/model-y' }, { label: 'Model 3', href: '/models/model-3' }, { label: 'Model S', href: '/models/model-s' },
      { label: 'Model X', href: '/models/model-x' }, { label: 'Cybertruck', href: '/models/cybertruck' }, { label: 'Roadster', href: '/models/roadster' },
      { label: 'Karşılaştır', href: '/compare' }, { label: 'Test sürüşü', href: '/drive' }
    ]
  },
  {
    id: 'enerji', name: 'Enerji',
    cards: [
      { label: 'Powerwall', image: '/images/stories/powerwall-unit.webp', links: [{ label: 'İncele', href: '/models/powerwall' }] },
      { label: 'Megapack', image: '/images/stories/megapack-unit.webp', links: [{ label: 'İncele', href: '/models/megapack' }] }
    ],
    links: [
      { label: 'Powerwall', href: '/models/powerwall' }, { label: 'Megapack', href: '/models/megapack' },
      { label: 'Enerji ürünleri', href: '/category/energy' }, { label: 'Teklif iste', href: '/contact' }
    ]
  },
  {
    id: 'sarj', name: 'Şarj',
    cards: [
      { label: 'Evde Şarj', image: '/images/categories/charging.webp', links: [{ label: 'İncele', href: '/charging' }, { label: 'Satın Al', href: '/category/charging' }] },
      { label: 'Şarj Noktaları', image: '/images/stories/supercharger.webp', links: [{ label: 'Haritada Bul', href: '/locations?type=charger' }] }
    ],
    links: [{ label: 'Evde şarj', href: '/charging' }, { label: 'Şarj ekipmanları', href: '/category/charging' }, { label: 'Şarj noktaları', href: '/locations?type=charger' }, { label: 'Mobil şarj kiti', href: '/product/mobil-sarj-kiti' }, { label: 'Kurulum desteği', href: '/contact' }]
  },
  {
    id: 'kesfet', name: 'Keşfet',
    links: [
      { label: 'Hakkımızda', href: '/about' }, { label: 'Mağaza ve servisler', href: '/locations' }, { label: 'Kampanyalar', href: '/campaigns' },
      { label: 'Sık sorulan sorular', href: '/faq' }, { label: 'İletişim', href: '/contact' }, { label: 'İade ve değişim', href: '/returns' }
    ]
  },
  {
    id: 'magaza', name: 'Shop',
    cards: [category('Şarj', 'charging'), category('Giyim', 'apparel'), category('Yaşam Tarzı', 'lifestyle')],
    links: [
      { label: 'Tüm mağaza', href: '/shop' }, { label: 'Şarj', href: '/category/charging' }, { label: 'Giyim', href: '/category/apparel' },
      { label: 'Yaşam tarzı', href: '/category/lifestyle' }, { label: 'Yedek parça', href: '/category/parts' }, { label: 'Seriler', href: '/collection' }
    ]
  }
]

export const footerLinks: NavLink[] = [
  { label: 'Gizlilik', href: '/privacy' }, { label: 'Kullanım koşulları', href: '/terms' }, { label: 'İade', href: '/returns' },
  { label: 'İletişim', href: '/contact' }, { label: 'SSS', href: '/faq' }, { label: 'Hakkımızda', href: '/about' },
  { label: 'Konumlar', href: '/locations' }, { label: 'Kampanyalar', href: '/campaigns' }, { label: 'Görsel kaynakları', href: '/credits' }
]

const vehicleSlide = (tag: string, title: string, slug: string, image = `/images/scenes/${slug}.webp`): CarouselSlide => ({
  tag, title, image, primaryCta: { label: 'Kendin Tasarla', href: `/design/${slug}` }, secondaryCta: { label: 'İncele', href: `/models/${slug}` }
})
export const vehicleSlides: CarouselSlide[] = [
  vehicleSlide('Orta boy SUV', 'Model Y', 'model-y', '/images/carousel-model-y.webp'),
  vehicleSlide('Sedan', 'Model 3', 'model-3', '/images/carousel-model-3.webp'),
  vehicleSlide('Büyük sedan', 'Model S', 'model-s', '/images/stories/model-s-road.webp'),
  vehicleSlide('Spor otomobil', 'Roadster', 'roadster', '/images/carousel-roadster.webp'),
  vehicleSlide('Yedi koltuklu SUV', 'Model X', 'model-x', '/images/stories/model-x-road.webp'),
  vehicleSlide('Pikap', 'Cybertruck', 'cybertruck', '/images/stories/cybertruck-mountain.webp')
]

export const energySlides: CarouselSlide[] = [
  { title: 'Powerwall', subtitle: 'Şebeke susar, eviniz çalışır', image: '/images/carousel-powerwall.webp', primaryCta: { label: 'İncele', href: '/models/powerwall' } },
  { title: 'Megapack', subtitle: 'Santral ölçeğinde depolama', image: '/images/stories/megapack-field.webp', primaryCta: { label: 'İncele', href: '/models/megapack' } }
]

export const promoCards = [
  { title: 'Karşılaştır', text: 'Menzil, hız ve fiyatı yan yana görün.', image: '/images/promo-envanter.webp', link: { label: 'Modelleri karşılaştır', href: '/compare' } },
  { title: 'Tesla Shop', text: 'Aksesuar, giyim ve şarj ekipmanları.', image: '/images/promo-shop.webp', link: { label: 'Alışverişe başla', href: '/shop' } }
]
