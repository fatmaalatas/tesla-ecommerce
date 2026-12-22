export interface NavLink { label: string, href: string }
export interface NavCard { label: string, image: string, links: NavLink[] }
export interface NavGroup { id: string, name: string, links: NavLink[], cards?: NavCard[] }
export interface CarouselSlide { title: string, image: string, primaryCta: NavLink, secondaryCta?: NavLink, tag?: string, subtitle?: string }

const model = (label: string, slug: string): NavCard => ({
  label, image: `/images/vehicles/${slug}.svg`,
  links: [{ label: 'İncele', href: `/models/${slug}` }, { label: 'Kendin tasarla', href: `/design/${slug}` }]
})
const category = (label: string, slug: string): NavCard => ({
  label, image: `/images/categories/${slug}.svg`, links: [{ label: 'Ürünleri gör', href: `/category/${slug}` }]
})

/** `links` mobil menüde tamamı, masaüstünde kartlarda yer almayanlar olarak gösterilir. */
export const navGroups: NavGroup[] = [
  {
    id: 'modeller', name: 'Araçlar',
    cards: [model('Nova', 'nova'), model('Lyra', 'lyra'), model('Vega', 'vega'), model('Orion', 'orion'), model('Titan', 'titan'), model('Comet', 'comet')],
    links: [
      { label: 'Nova', href: '/models/nova' }, { label: 'Lyra', href: '/models/lyra' }, { label: 'Vega', href: '/models/vega' },
      { label: 'Orion', href: '/models/orion' }, { label: 'Titan', href: '/models/titan' }, { label: 'Comet', href: '/models/comet' },
      { label: 'Karşılaştır', href: '/compare' }, { label: 'Test sürüşü', href: '/drive' }
    ]
  },
  {
    id: 'enerji', name: 'Enerji',
    cards: [
      { label: 'EvPil', image: '/images/vehicles/evpil.svg', links: [{ label: 'İncele', href: '/models/evpil' }] },
      { label: 'MegaPil', image: '/images/vehicles/megapil.svg', links: [{ label: 'İncele', href: '/models/megapil' }] }
    ],
    links: [
      { label: 'EvPil', href: '/models/evpil' }, { label: 'MegaPil', href: '/models/megapil' },
      { label: 'Enerji ürünleri', href: '/category/energy' }, { label: 'Teklif iste', href: '/contact' }
    ]
  },
  {
    id: 'sarj', name: 'Şarj',
    cards: [category('Evde şarj', 'charging')],
    links: [{ label: 'Şarj ekipmanları', href: '/category/charging' }, { label: 'Şarj noktaları', href: '/locations?type=charger' }]
  },
  {
    id: 'kesfet', name: 'Keşfet',
    links: [
      { label: 'Hakkımızda', href: '/about' }, { label: 'Mağaza ve servisler', href: '/locations' }, { label: 'Kampanyalar', href: '/campaigns' },
      { label: 'Sık sorulan sorular', href: '/faq' }, { label: 'İletişim', href: '/contact' }, { label: 'İade ve değişim', href: '/returns' }
    ]
  },
  {
    id: 'magaza', name: 'Mağaza',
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
  { label: 'Konumlar', href: '/locations' }, { label: 'Kampanyalar', href: '/campaigns' }
]

const vehicleSlide = (tag: string, title: string, slug: string, image = `/images/scenes/${slug}.svg`): CarouselSlide => ({
  tag, title, image, primaryCta: { label: 'Kendin tasarla', href: `/design/${slug}` }, secondaryCta: { label: 'İncele', href: `/models/${slug}` }
})
export const vehicleSlides: CarouselSlide[] = [
  vehicleSlide('Orta boy SUV', 'Nova', 'nova', '/images/carousel-nova.svg'),
  vehicleSlide('Sedan', 'Lyra', 'lyra', '/images/carousel-lyra.svg'),
  vehicleSlide('Spor otomobil', 'Comet', 'comet', '/images/carousel-comet.svg'),
  vehicleSlide('Yedi koltuklu SUV', 'Orion', 'orion'),
  vehicleSlide('Pikap', 'Titan', 'titan')
]

export const energySlides: CarouselSlide[] = [
  { title: 'EvPil', subtitle: 'Şebeke susar, eviniz çalışır', image: '/images/carousel-evpil.svg', primaryCta: { label: 'İncele', href: '/models/evpil' } },
  { title: 'MegaPil', subtitle: 'Santral ölçeğinde depolama', image: '/images/carousel-megapil.svg', primaryCta: { label: 'İncele', href: '/models/megapil' } }
]

export const promoCards = [
  { title: 'Karşılaştır', text: 'Menzil, hız ve fiyatı yan yana görün.', image: '/images/promo-envanter.svg', link: { label: 'Modelleri karşılaştır', href: '/compare' } },
  { title: 'VOLTA Mağaza', text: 'Aksesuar, giyim ve şarj ekipmanları.', image: '/images/promo-shop.svg', link: { label: 'Alışverişe başla', href: '/shop' } }
]
