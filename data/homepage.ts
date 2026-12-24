import { sectionId } from '~/utils/format'
import { vehicleImage } from '~/utils/vehicles'

export interface NavLink { label: string, href: string }
/** `href` verilen kartın tamamı bağlantıdır; altında ayrıca bağlantı bulunmaz. */
export interface NavCard { label: string, image: string, href?: string, links?: NavLink[] }
/** Bağlantısı olmayan sütun başlığı düz metin olarak yazılır. */
export interface NavColumn { label: string, href?: string, links: NavLink[], menuOnly?: boolean }
/** `menuOnly` olan grup ve sütunlar üst çubukta değil, yalnızca Menü düğmesinin açtığı listede görünür. */
export interface NavGroup { id: string, name: string, links: NavLink[], href?: string, cards?: NavCard[], columns?: NavColumn[], menuOnly?: boolean }
export interface CarouselSlide { title: string, image: string, primaryCta: NavLink, secondaryCta?: NavLink, tag?: string, subtitle?: string }

const model = (label: string, slug: string): NavCard => ({
  label, image: vehicleImage(slug, slug === 'cybertruck' ? 'silver' : slug === 'roadster' ? 'red' : 'white'),
  links: [{ label: 'Öğren', href: `/models/${slug}` }, ...(slug === 'model-y' ? [{ label: 'Şimdi Tasarla', href: `/design/${slug}` }] : [])]
})

const column = (label: string, slug: string, sections: string[]): NavColumn => ({
  label, href: `/category/${slug}`, links: sections.map(title => ({ label: title, href: `/category/${slug}#${sectionId(title)}` }))
})
const ACCESSORIES = ['En Çok Satanlar', 'Yer Paspasları', 'İç Mekan', 'Dış', 'Jantlar ve Lastikler']
/** Tesla'daki gibi her modelin altında; ürünleri ortak Yedek Parça kategorisindedir. */
const PARTS: NavLink[] = ['Parçalar', 'Anahtarlar'].map(title => ({ label: title, href: `/category/parts#${sectionId(title)}` }))
const accessories = (label: string, slug: string, sections = ACCESSORIES): NavColumn => {
  const base = column(label, slug, sections)
  return { ...base, links: [...base.links, ...PARTS] }
}
const shopGroup = (id: string, name: string, columns: NavColumn[]): NavGroup => ({ id, name, columns, links: columns.flatMap(c => c.href ? [{ label: c.label, href: c.href }] : []) })
const exploreGroup = (columns: NavColumn[]): NavGroup => ({ id: 'kesfet', name: 'Keşfet', columns, links: columns.flatMap(c => c.links) })

/** Mağaza sayfalarında ana menünün yerini alan kategori menüsü. */
export const shopNavGroups: NavGroup[] = [
  shopGroup('sarj', 'Şarj', [column('Şarj', 'charging', ['Şarj aletleri', 'Adaptörler', 'Parçalar'])]),
  shopGroup('araclar', 'Araç Aksesuarları', [
    accessories('Model S', 'model-s-accessories'), accessories('Model 3', 'model-3-accessories'), accessories('Model X', 'model-x-accessories', ACCESSORIES.slice(0, 4)), accessories('Model Y', 'model-y-accessories'),
    { ...column('Cybertruck', 'cybertruck-accessories', ACCESSORIES), menuOnly: true }, { ...column('Yedek Parça', 'parts', ['Parçalar', 'Jantlar ve Lastikler', 'Anahtarlar']), menuOnly: true }
  ]),
  { ...shopGroup('yasam', 'Giyim ve Yaşam Tarzı', [
    column('Giyim', 'apparel', ['Üst Giyim', 'Ceketler', 'Aksesuarlar']), column('Yaşam Tarzı', 'lifestyle', ['Bardak ve Termoslar', 'Model Araçlar', 'Çantalar', 'Teknoloji'])
  ]), menuOnly: true },
  { ...shopGroup('enerji', 'Enerji', [column('Enerji', 'energy', ['Batarya', 'Güneş Enerjisi'])]), menuOnly: true }
]

/** `links` mobil menüde tamamı, masaüstünde kartlarda yer almayanlar olarak gösterilir. */
export const navGroups: NavGroup[] = [
  {
    id: 'modeller', name: 'Araçlar',
    cards: [model('Model 3', 'model-3'), model('Model Y', 'model-y'), model('Roadster', 'roadster')],
    links: [
      { label: 'Model 3', href: '/models/model-3' }, { label: 'Model Y', href: '/models/model-y' }, { label: 'Roadster', href: '/models/roadster' },
      { label: 'Test sürüşü', href: '/drive' }, { label: 'Trip Planner', href: '/trips' }, { label: 'Sertifikalı İkinci El', href: '/certified-pre-owned' }, { label: 'Karşılaştır', href: '/compare' },
      { label: 'Şirket Aracı', href: '/fleet' }, { label: 'We, Robot', href: '/we-robot' }, { label: 'Araç Güvenlik Raporu', href: '/tesla-assisted-driving/safety' }, { label: 'Model S', href: '/models/model-s' }, { label: 'Model X', href: '/models/model-x' }
    ]
  },
  {
    id: 'enerji', name: 'Enerji',
    cards: [
      { label: 'Powerwall', image: '/images/stories/powerwall-unit.webp', links: [{ label: 'Öğren', href: '/models/powerwall' }] },
      { label: 'Megapack', image: '/images/stories/megapack-unit.webp', links: [{ label: 'Öğren', href: '/models/megapack' }] }
    ],
    links: [
      { label: 'Powerwall', href: '/models/powerwall' }, { label: 'Megapack', href: '/models/megapack' },
      { label: 'Tesla ile Ortaklık Yapın', href: '/energy_partner-with-tesla' }, { label: 'Cihazlar', href: '/utilities' }, { label: 'Ticari', href: '/commercial' }
    ]
  },
  {
    id: 'sarj', name: 'Şarj',
    cards: [
      { label: 'Şarj', image: '/images/menu/charge-port.webp', links: [{ label: 'Öğren', href: '/charging' }] },
      { label: 'Evde Şarj', image: '/images/menu/wall-charger.webp', links: [{ label: 'Öğren', href: '/home-charging' }] },
      { label: 'Supercharge', image: '/images/menu/supercharger.webp', links: [{ label: 'Öğren', href: '/supercharger' }, { label: 'Bul', href: '/locations?type=charger' }] },
      { label: 'İşletmeler İçin Supercharger', image: '/images/menu/supercharger-business.webp', links: [{ label: 'Öğren', href: '/supercharger-for-business' }, { label: 'Sipariş', href: '/supercharger-for-business#siparis' }] }
    ],
    links: [
      { label: 'Şarj', href: '/charging' }, { label: 'Evde Şarj', href: '/home-charging' }, { label: 'Supercharge', href: '/supercharger' }, { label: 'İşletmeler İçin Supercharger', href: '/supercharger-for-business' },
      { label: 'Destination Charging', href: '/destination-charging' }, { label: 'Wall Connector Sahibi Ol', href: '/charging-partners' }
    ]
  },
  exploreGroup([
    { label: 'Kaynaklar', links: [{ label: 'Test sürüşü', href: '/drive' }, { label: 'Etkinlikler', href: '/events' }, { label: 'Bilgi', href: '/learn' }, { label: 'Video Kılavuzları', href: '/support/meet-your-tesla' }] },
    { label: 'Konum Hizmetleri', links: [{ label: 'Bizi bul', href: '/locations' }, { label: 'Tesla Sertifikalı Kurulum Uzmanı Bul', href: '/support/certified-installers' }, { label: 'Bir Kaporta Atölyesi Bulun', href: '/support/body-shop-support' }] },
    { label: 'Şirket', links: [{ label: 'Hakkında', href: '/about' }, { label: 'Kariyer', href: '/careers' }, { label: 'Yatırımcı İlişkileri', href: 'https://ir.tesla.com/' }] }
  ]),  {
    // Tesla'daki gibi üzerine gelince iki kategori açılır, tıklanınca mağazaya gider.
    id: 'magaza', name: 'Shop', href: '/shop',
    cards: [{ label: 'Şarj', image: '/images/menu/wall-charger.webp', href: '/category/charging' }, { label: 'Araç Aksesuarları', image: '/images/menu/wheel.webp', href: '/category/model-y-accessories' }],
    links: [
      { label: 'Mağaza', href: '/shop' }, { label: 'Tüm Ürünler', href: '/search' }, { label: 'Şarj', href: '/category/charging' }, { label: 'Giyim', href: '/category/apparel' },
      { label: 'Yaşam tarzı', href: '/category/lifestyle' }, { label: 'Yedek parça', href: '/category/parts' }, { label: 'Seriler', href: '/collection' }
    ]
  }
]

export const footerLinks: NavLink[] = [
  { label: 'Gizlilik ve Mevzuat', href: '/privacy' }, { label: 'İletişim', href: '/contact' }, { label: 'Konumlar', href: '/locations' },
  { label: 'Öğren', href: '/learn' }, { label: 'Güncellemeleri Al', href: '/updates' }, { label: 'Görsel kaynakları', href: '/credits' }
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
  { title: 'Envanter', text: 'Teslime hazır Tesla araçlarını bulun', image: '/images/promo-envanter.webp', link: { label: 'Envanteri Keşfedin', href: '/inventory' } },
  { title: 'Tesla Shop', text: 'Araç aksesuarları ve Tesla ürünleri satın alın', image: '/images/promo-shop.webp', link: { label: 'Şimdi satın al', href: '/shop' } }
]
