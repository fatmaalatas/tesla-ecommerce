export interface NavLink { label: string, href: string }
export interface NavGroup { id: string, name: string, intro: string, links: NavLink[], image: string }
export interface CarouselSlide { subtitle: string, title: string, image: string, primaryCta: NavLink, secondaryCta?: NavLink }

export const navGroups: NavGroup[] = [
  {
    id: 'modeller', name: 'Modeller', intro: 'Şehirden uzun yola, altı elektrikli model.', image: '/images/vehicles/nova-blue.svg',
    links: [
      { label: 'Nova', href: '/models/nova' }, { label: 'Lyra', href: '/models/lyra' }, { label: 'Vega', href: '/models/vega' },
      { label: 'Orion', href: '/models/orion' }, { label: 'Titan', href: '/models/titan' }, { label: 'Comet', href: '/models/comet' },
      { label: 'Karşılaştır', href: '/compare' }, { label: 'Test sürüşü', href: '/drive' }
    ]
  },
  {
    id: 'magaza', name: 'Mağaza', intro: 'Aracınız, eviniz ve kendiniz için.', image: '/images/categories/apparel.svg',
    links: [
      { label: 'Tüm mağaza', href: '/shop' }, { label: 'Şarj', href: '/category/charging' }, { label: 'Giyim', href: '/category/apparel' },
      { label: 'Yaşam tarzı', href: '/category/lifestyle' }, { label: 'Yedek parça', href: '/category/parts' },
      { label: 'Seriler', href: '/collection' }, { label: 'Kampanyalar', href: '/campaigns' }
    ]
  },
  {
    id: 'enerji', name: 'Enerji', intro: 'Üretin, depolayın, ihtiyaç duyunca kullanın.', image: '/images/categories/energy.svg',
    links: [
      { label: 'EvPil', href: '/models/evpil' }, { label: 'MegaPil', href: '/models/megapil' },
      { label: 'Enerji ürünleri', href: '/category/energy' }, { label: 'Şarj noktaları', href: '/locations?type=charger' }
    ]
  },
  {
    id: 'destek', name: 'Destek', intro: 'Sorularınız için buradayız.', image: '/images/categories/parts.svg',
    links: [
      { label: 'Sık sorulan sorular', href: '/faq' }, { label: 'İletişim', href: '/contact' },
      { label: 'Mağaza ve servisler', href: '/locations' }, { label: 'İade ve değişim', href: '/returns' }, { label: 'Hakkımızda', href: '/about' }
    ]
  }
]

export const footerGroups: Array<{ title: string, links: NavLink[] }> = [
  { title: 'Alışveriş', links: [{ label: 'Mağaza', href: '/shop' }, { label: 'Kampanyalar', href: '/campaigns' }, { label: 'Siparişlerim', href: '/account/orders' }] },
  { title: 'VOLTA', links: [{ label: 'Hakkımızda', href: '/about' }, { label: 'Konumlar', href: '/locations' }, { label: 'İletişim', href: '/contact' }] },
  { title: 'Yardım', links: [{ label: 'SSS', href: '/faq' }, { label: 'İade ve değişim', href: '/returns' }, { label: 'Gizlilik', href: '/privacy' }, { label: 'Kullanım koşulları', href: '/terms' }] }
]

export const vehicleSlides: CarouselSlide[] = [
  { subtitle: 'Orta boy SUV', title: 'Nova', image: '/images/carousel-nova.svg', primaryCta: { label: 'Kendin tasarla', href: '/design/nova' }, secondaryCta: { label: 'İncele', href: '/models/nova' } },
  { subtitle: 'Sedan', title: 'Lyra', image: '/images/carousel-lyra.svg', primaryCta: { label: 'Kendin tasarla', href: '/design/lyra' }, secondaryCta: { label: 'İncele', href: '/models/lyra' } },
  { subtitle: 'Spor otomobil', title: 'Comet', image: '/images/carousel-comet.svg', primaryCta: { label: 'Kendin tasarla', href: '/design/comet' }, secondaryCta: { label: 'İncele', href: '/models/comet' } }
]

export const energySlides: CarouselSlide[] = [
  { subtitle: 'EvPil', title: 'Şebeke susar, eviniz çalışır', image: '/images/carousel-evpil.svg', primaryCta: { label: 'İncele', href: '/models/evpil' } },
  { subtitle: 'MegaPil', title: 'Santral ölçeğinde depolama', image: '/images/carousel-megapil.svg', primaryCta: { label: 'İncele', href: '/models/megapil' } }
]
