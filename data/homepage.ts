import { sectionId } from '~/utils/format'
import { vehicleImage } from '~/utils/vehicles'

export interface NavLink { label: string, href: string }
export interface NavCard { label: string, image: string, links: NavLink[] }
export interface NavColumn extends NavLink { links: NavLink[] }
export interface NavGroup { id: string, name: string, links: NavLink[], cards?: NavCard[], columns?: NavColumn[] }
export interface CarouselSlide { title: string, image: string, primaryCta: NavLink, secondaryCta?: NavLink, tag?: string, subtitle?: string }

const model = (label: string, slug: string): NavCard => ({
  label, image: vehicleImage(slug, slug === 'cybertruck' ? 'silver' : slug === 'roadster' ? 'red' : 'white'),
  links: [{ label: 'Ek Bilgi', href: `/models/${slug}` }, { label: 'Şimdi sipariş et', href: `/design/${slug}` }]
})
const category = (label: string, slug: string): NavCard => ({
  label, image: `/images/categories/${slug}.webp`, links: [{ label: 'Ürünleri gör', href: `/category/${slug}` }]
})

const column = (label: string, slug: string, sections: string[]): NavColumn => ({
  label, href: `/category/${slug}`, links: sections.map(title => ({ label: title, href: `/category/${slug}#${sectionId(title)}` }))
})
const ACCESSORIES = ['En Çok Satanlar', 'Yer Paspasları', 'İç Mekan', 'Dış', 'Jantlar ve Lastikler']
const shopGroup = (id: string, name: string, columns: NavColumn[]): NavGroup => ({ id, name, columns, links: columns.map(c => ({ label: c.label, href: c.href })) })

/** Mağaza sayfalarında ana menünün yerini alan kategori menüsü. */
export const shopNavGroups: NavGroup[] = [
  shopGroup('sarj', 'Şarj', [column('Şarj', 'charging', ['Şarj aletleri', 'Adaptörler', 'Parçalar'])]),
  shopGroup('araclar', 'Araç Aksesuarları', [
    column('Model S', 'model-s-accessories', ACCESSORIES), column('Model 3', 'model-3-accessories', ACCESSORIES), column('Model X', 'model-x-accessories', ACCESSORIES.slice(0, 4)),
    column('Model Y', 'model-y-accessories', ACCESSORIES), column('Cybertruck', 'cybertruck-accessories', ACCESSORIES), column('Yedek Parça', 'parts', ['Parçalar', 'Jantlar ve Lastikler', 'Anahtarlar'])
  ]),
  shopGroup('yasam', 'Giyim ve Yaşam Tarzı', [
    column('Giyim', 'apparel', ['Üst Giyim', 'Ceketler', 'Aksesuarlar']), column('Yaşam Tarzı', 'lifestyle', ['Bardak ve Termoslar', 'Model Araçlar', 'Çantalar', 'Teknoloji'])
  ]),
  shopGroup('enerji', 'Enerji', [column('Enerji', 'energy', ['Batarya', 'Güneş Enerjisi'])])
]

/** `links` mobil menüde tamamı, masaüstünde kartlarda yer almayanlar olarak gösterilir. */
export const navGroups: NavGroup[] = [
  {
    id: 'modeller', name: 'Araçlar',
    cards: [model('Model Y', 'model-y'), model('Model 3', 'model-3'), model('Model S', 'model-s'), model('Model X', 'model-x'), model('Cybertruck', 'cybertruck'), model('Roadster', 'roadster')],
    links: [
      { label: 'Model Y', href: '/models/model-y' }, { label: 'Model 3', href: '/models/model-3' }, { label: 'Model S', href: '/models/model-s' },
      { label: 'Model X', href: '/models/model-x' }, { label: 'Cybertruck', href: '/models/cybertruck' }, { label: 'Roadster', href: '/models/roadster' },
      { label: 'Envanter', href: '/inventory' }, { label: 'Karşılaştır', href: '/compare' }, { label: 'Test Sürüşü', href: '/drive' }
    ]
  },
  {
    id: 'enerji', name: 'Enerji',
    cards: [
      { label: 'Powerwall', image: '/images/stories/powerwall-unit.webp', links: [{ label: 'Ek Bilgi', href: '/models/powerwall' }] },
      { label: 'Megapack', image: '/images/stories/megapack-unit.webp', links: [{ label: 'Ek Bilgi', href: '/models/megapack' }] }
    ],
    links: [
      { label: 'Powerwall', href: '/models/powerwall' }, { label: 'Megapack', href: '/models/megapack' },
      { label: 'Enerji ürünleri', href: '/category/energy' }, { label: 'Teklif iste', href: '/contact' }
    ]
  },
  {
    id: 'sarj', name: 'Şarj',
    cards: [
      { label: 'Evde Şarj', image: '/images/categories/charging.webp', links: [{ label: 'Ek Bilgi', href: '/home-charging' }, { label: 'Satın Al', href: '/category/charging' }] },
      { label: 'Supercharger', image: '/images/stories/supercharger.webp', links: [{ label: 'Bizi Bul', href: '/locations?type=charger' }] }
    ],
    links: [{ label: 'Şarj', href: '/charging' }, { label: 'Evde Şarj', href: '/home-charging' }, { label: 'Şarj ekipmanları', href: '/category/charging' }, { label: 'Şarj noktaları', href: '/locations?type=charger' }, { label: 'Mobil Konnektör', href: '/product/mobil-sarj-kiti' }, { label: 'Kurulum desteği', href: '/contact' }]
  },
  {
    id: 'kesfet', name: 'Keşfet',
    links: [
      { label: 'Hakkımızda', href: '/about' }, { label: 'Mağaza ve servisler', href: '/locations' }, { label: 'Kampanyalar', href: '/campaigns' },
      { label: 'Destek', href: '/faq' }, { label: 'İletişim', href: '/contact' }, { label: 'İade ve değişim', href: '/returns' }
    ]
  },
  {
    id: 'magaza', name: 'Shop',
    cards: [category('Şarj', 'charging'), category('Giyim', 'apparel'), category('Yaşam Tarzı', 'lifestyle')],
    links: [
      { label: 'Mağaza', href: '/shop' }, { label: 'Tüm Ürünler', href: '/search' }, { label: 'Şarj', href: '/category/charging' }, { label: 'Giyim', href: '/category/apparel' },
      { label: 'Yaşam tarzı', href: '/category/lifestyle' }, { label: 'Yedek parça', href: '/category/parts' }, { label: 'Seriler', href: '/collection' }
    ]
  }
]

export const footerLinks: NavLink[] = [
  { label: 'Gizlilik ve Mevzuat', href: '/privacy' }, { label: 'İletişim', href: '/contact' }, { label: 'Konumlar', href: '/locations' },
  { label: 'Öğren', href: '/faq' }, { label: 'Görsel kaynakları', href: '/credits' }
]

export const vehicleSlides: CarouselSlide[] = [
  { tag: 'Orta boyutlu SUV', title: 'Model Y', image: '/images/carousel-model-y.webp', primaryCta: { label: 'Kendin Tasarla', href: '/design/model-y' }, secondaryCta: { label: 'Ek Bilgi', href: '/models/model-y' } },
  { tag: 'Spor Sedan', title: 'Model 3', image: '/images/carousel-model-3.webp', primaryCta: { label: 'Kendin Tasarla', href: '/design/model-3' }, secondaryCta: { label: 'Ek Bilgi', href: '/models/model-3' } },
  { tag: 'Spor Araç', title: 'Roadster', image: '/images/carousel-roadster.webp', primaryCta: { label: 'Güncellemeleri Al', href: '/models/roadster#guncellemeler' }, secondaryCta: { label: 'Ek Bilgi', href: '/models/roadster' } }
]

export const energySlides: CarouselSlide[] = [
  { title: 'Powerwall', subtitle: 'Kesintiler Sırasında Işıklarınızı Açık Tutun', image: '/images/carousel-powerwall.webp', primaryCta: { label: 'Güncellemeleri Al', href: '/models/powerwall#guncellemeler' }, secondaryCta: { label: 'Ek Bilgi', href: '/models/powerwall' } },
  { title: 'Megapack', subtitle: 'Devasa Enerji Desteği İçin Devasa Bataryalar', image: '/images/stories/megapack-field.webp', primaryCta: { label: 'Ek Bilgi', href: '/models/megapack' } }
]

export const promoCards = [
  { title: 'Envanter', text: 'Hazır bekleyen araçları görün.', image: '/images/promo-envanter.webp', link: { label: 'Envanteri Keşfedin', href: '/inventory' } },
  { title: 'Tesla Shop', text: 'Aksesuar, giyim ve şarj ekipmanları.', image: '/images/promo-shop.webp', link: { label: 'Şimdi satın al', href: '/shop' } }
]
