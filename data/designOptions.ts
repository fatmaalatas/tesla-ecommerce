import type { DesignChoice, DesignFacts, DesignFeature, DesignPaint, DesignTrim } from '~~/types'
import { netPrice, quoteCar } from '~/utils/carPrice'

/**
 * Kendin Tasarla seçenekleri. Model Y'nin adları, fiyatları ve vergi oranları
 * Tesla Türkiye'deki gibidir; Türkiye'de satılmayan modellerin fiyatları örnektir.
 */
const PAINT = 36200
const RWD = 0.55
const AWD = 0.75

const NAMES: Record<string, string> = { white: 'Pearl White Multi-Coat', black: 'Diamond Black', blue: 'Deep Blue', marine: 'Marine Blue', red: 'Ultra Red', graphite: 'Stealth Grey', silver: 'Quicksilver' }
const paint = (color: string, price = PAINT, name = NAMES[color] ?? color): DesignPaint => ({ id: color, name, price, color })
const wheel = (id: string, name: string, image: string, price = 0): DesignChoice => ({ id, name, price, image: `/images/design/wheel-${image}.webp` })

const BLACK: DesignChoice = { id: 'black', name: 'All Black İç Mekan', price: 0 }
const WHITE: DesignChoice = { id: 'white', name: 'Siyah ve Beyaz İç Mekan', price: PAINT }

type Panel = [label: string, items: string[]]
function features(images: Record<DesignFeature['id'], string>, panels: Partial<Record<DesignFeature['id'], Panel>>, tabs: Partial<Record<DesignFeature['id'], string>> = {}): DesignFeature[] {
  const names: Record<DesignFeature['id'], string> = { exterior: 'Dış', interior: 'İç Mekan', tech: 'Teknoloji', comfort: 'Sürüş Konforu' }
  return (['exterior', 'interior', 'tech', 'comfort'] as const).flatMap((id) => {
    const panel = panels[id]
    return panel ? [{ id, label: panel[0], items: panel[1], tab: tabs[id] ?? names[id], image: images[id] }] : []
  })
}

const Y_IMAGES = { exterior: '/images/stories/model-y-road.webp', interior: '/images/stories/interior-black.webp', tech: '/images/stories/video-touchscreen.webp', comfort: '/images/stories/video-cabin-open-road.webp' }
const Y_PREMIUM = features(Y_IMAGES, {
  exterior: ['Geliştirilmiş Dış Görünüm', ['Önde ve arkada LED ışık şeridi', 'Daha uzun menzil için geliştirilmiş aerodinami', 'Otomatik kararan, elektrikli katlanır yan aynalar']],
  interior: ['Premium İç Mekan', ['Isıtmalı ve havalandırmalı ön koltuklar', 'Cam tavan', 'Elektrikle katlanan ikinci sıra koltuklar', 'Kapaklı orta konsol']],
  tech: ['Premium Teknoloji', ['15 hoparlöre kadar ve 1 subwoofer\'lı ses sistemi', '8" ikinci sıra dokunmatik ekran', 'Kabini saran ortam ışıkları', 'HEPA filtresi']],
  comfort: ['Geliştirilmiş Süspansiyon', ['Frekansa duyarlı amortisörler', 'Daha yumuşak sürüş', 'Yol gürültüsünü azaltan kabin yalıtımı']]
}, { comfort: 'Süspansiyon' })
const Y_PAINTS = [paint('graphite', 0), paint('black'), paint('white'), paint('marine'), paint('silver'), paint('red')]
const Y_WHEELS = [wheel('19', '19" Crossflow Jantlar', 'nova'), wheel('20', '20" Helix 2.0 Jantlar', 'helix', 66850)]

const MODEL_Y: DesignTrim[] = [
  {
    id: 'base', group: 'base', note: 'Arkadan Çekiş', engine: 'Arkadan Çekiş', price: 0, taxRate: RWD,
    facts: { range: '534 km', speed: '201 km/s', accel: '7,8 sn' },
    paints: [paint('graphite'), paint('black'), paint('white'), paint('blue', PAINT, 'Coastal Blue')],
    wheels: [wheel('18', '18" Aperture Jantlar', 'aperture')], cabins: [BLACK],
    features: features(Y_IMAGES, {
      exterior: ['Dış', ['Menzili artıran aerodinamik gövde', 'Elleriniz doluyken açılan bagaj', 'Elektrikli katlanır yan aynalar']],
      interior: ['İç Mekan', ['Örgü tekstil tavan', 'Dokuma tekstil ve vegan deri koltuklar', 'Isıtmalı ön koltuklar', 'Elle katlanan ikinci sıra koltuklar', 'Açık orta konsol']],
      tech: ['Teknoloji', ['7 hoparlörlü ses sistemi', '16" QHD ön dokunmatik ekran', '3 adet USB-C girişi', 'Kablosuz telefon şarjı']],
      comfort: ['Sürüş Konforu', ['Pasif amortisörler', 'Ayarlı süspansiyon', 'Sessiz kabin için akustik cam']]
    })
  },
  { id: 'premium-rwd', group: 'premium', badge: 'Premium', note: 'Arkadan Çekiş ve Dört Çeker', choice: 'Long Range Arkadan Çekiş', engine: 'Long Range Arkadan Çekiş', price: 400000, taxRate: RWD, facts: { range: '603 km', speed: '201 km/s', accel: '7,6 sn' }, paints: Y_PAINTS, wheels: Y_WHEELS, cabins: [BLACK, WHITE], features: Y_PREMIUM },
  { id: 'premium-awd', group: 'premium', badge: 'Premium', note: 'Arkadan Çekiş ve Dört Çeker', choice: 'Long Range Dört Çeker', engine: 'Long Range Çift Motor Dört Çeker', price: 500000, taxRate: AWD, facts: { range: '622 km', speed: '201 km/s', accel: '4,6 sn' }, rangeByWheel: { 20: '600 km' }, paints: Y_PAINTS, wheels: Y_WHEELS, cabins: [BLACK, WHITE], features: Y_PREMIUM },
  {
    id: 'performance', group: 'performance', badge: 'Performance', note: 'Dört Çeker', engine: 'Çift Motorlu Dört Çeker', price: 665000, taxRate: AWD,
    facts: { range: '580 km', speed: '250 km/s', accel: '3,5 sn' }, paints: Y_PAINTS, wheels: [wheel('21', '21" Arachnid 2.0 Jantlar', 'arachnid')], cabins: [BLACK, WHITE],
    features: features({ ...Y_IMAGES, comfort: '/images/stories/video-steering.webp' }, {
      exterior: ['Aerodinamik Dış', ['Performance tamponları ve arka spoyler', 'Hızda dengeyi artıran gövde ayrıntıları', 'Elektrikli katlanır yan aynalar']],
      interior: ['Zarif İç Mekan', ['Karbon fiber ayrıntılar ve Performance rozetleri', 'Havalandırmalı spor koltuklar', 'Elektrikli baldır desteği', 'Isıtmalı, elektrikle katlanan ikinci sıra']],
      comfort: ['Performanslı Sürüş', ['Uyarlanır süspansiyon', 'Kırmızı kaliperli güçlü frenler', 'Pist kullanımına uygun sürüş modu']]
    }, { comfort: 'Sürüş' })
  }
]

interface Extra { badge: string, note: string, price: number, taxRate?: number, facts: DesignFacts }
interface Line { drive: string, taxRate: number, colors: string[], wheels: DesignChoice[], extras: Extra[], image: string, interior: string }

/** Türkiye'de satılmayan modeller: sürümler aynı renk, jant ve kabin listesini paylaşır. */
function lineup({ drive, taxRate, colors, wheels, extras, image, interior }: Line): DesignTrim[] {
  const shared = {
    paints: colors.map((c, i) => paint(c, i ? PAINT : 0)), wheels, cabins: [BLACK, WHITE],
    features: features({ exterior: image, interior, tech: '/images/stories/video-touchscreen.webp', comfort: '/images/stories/video-cabin-open-road.webp' }, {
      exterior: ['Dış', ['Düşük sürtünmeli gövde', 'LED farlar', 'Elektrikli katlanır yan aynalar']],
      interior: ['İç Mekan', ['Isıtmalı ve havalandırmalı ön koltuklar', 'Cam tavan', 'Katlanan arka koltuklar']],
      tech: ['Teknoloji', ['Büyük orta dokunmatik ekran', 'Premium ses sistemi', 'Kablosuz telefon şarjı']],
      comfort: ['Sürüş Konforu', ['Ayarlı süspansiyon', 'Akustik camlarla sessiz kabin']]
    })
  }
  return [
    { id: 'base', group: 'base', note: drive, engine: drive, price: 0, taxRate, facts: {}, ...shared },
    ...extras.map(e => ({ id: e.badge.toLowerCase(), group: e.badge.toLowerCase(), badge: e.badge, note: e.note, engine: e.note, price: e.price, taxRate: e.taxRate ?? taxRate, facts: e.facts, ...shared }))
  ]
}

export const DESIGNS: Record<string, DesignTrim[]> = {
  'model-y': MODEL_Y,
  'model-3': lineup({ drive: 'Arkadan Çekiş', taxRate: RWD, colors: ['white', 'black', 'blue', 'red'], image: '/images/stories/model-3-road.webp', interior: '/images/stories/interior-black.webp',
    wheels: [wheel('18', '18" Photon Jantlar', 'aperture'), wheel('19', '19" Nova Jantlar', 'nova', 60000)],
    extras: [{ badge: 'Premium', note: 'Long Range Arkadan Çekiş', price: 290000, facts: {} }, { badge: 'Performance', note: 'Çift Motorlu Dört Çeker', price: 520000, taxRate: AWD, facts: { accel: '3,1 sn', speed: '262 km/s' } }] }),
  'model-s': lineup({ drive: 'Dört Çeker', taxRate: AWD, colors: ['white', 'blue', 'red'], image: '/images/stories/model-s-road.webp', interior: '/images/stories/interior-yoke.webp',
    wheels: [wheel('19', '19" Magnetite Jantlar', 'nova'), wheel('21', '21" Velarium Jantlar', 'arachnid', 160000)],
    extras: [{ badge: 'Plaid', note: 'Üç Motorlu Dört Çeker', price: 570000, facts: { accel: '2,1 sn', speed: '322 km/s' } }] }),
  'model-x': lineup({ drive: 'Dört Çeker', taxRate: AWD, colors: ['white', 'black', 'blue', 'silver', 'red'], image: '/images/stories/model-x-road.webp', interior: '/images/stories/interior-yoke.webp',
    wheels: [wheel('20', '20" Perihelix Jantlar', 'nova'), wheel('22', '22" Machina Jantlar', 'machina', 190000)],
    extras: [{ badge: 'Plaid', note: 'Üç Motorlu Dört Çeker', price: 520000, facts: { accel: '2,6 sn', speed: '262 km/s' } }] }),
  'cybertruck': lineup({ drive: 'Dört Çeker', taxRate: AWD, colors: ['silver', 'black'], image: '/images/stories/cybertruck-detail.webp', interior: '/images/stories/interior-yoke.webp',
    wheels: [wheel('20', '20" Cyber Jantlar', 'machina')],
    extras: [{ badge: 'Cyberbeast', note: 'Üç Motorlu Dört Çeker', price: 660000, facts: { accel: '2,7 sn' } }] })
}

/** Model Y'nin bütün renkleri aynı kesitten üretildi; diğer modeller kendi fotoğraflarını kullanır. */
export const designImage = (slug: string, color: string): string => slug === 'model-y' ? `/images/design/model-y-${color}.webp` : `/images/vehicles/${slug}-${color}.webp`

export const EXTERIOR_PHOTOS: Record<string, string[]> = {
  'model-y': ['/images/stories/model-y-road.webp', '/images/carousel-model-y.webp', '/images/pages/model-y-red.webp', '/images/stories/video-charge-port.webp', '/images/scenes/model-y.webp'],
  'model-3': ['/images/stories/model-3-road.webp', '/images/stories/model-3-dusk.webp', '/images/scenes/model-3.webp'],
  'model-s': ['/images/stories/model-s-road.webp', '/images/scenes/model-s.webp'],
  'model-x': ['/images/stories/model-x-road.webp', '/images/stories/model-x-doors.webp', '/images/scenes/model-x.webp'],
  'cybertruck': ['/images/stories/cybertruck-forest.webp', '/images/stories/cybertruck-lake.webp', '/images/scenes/cybertruck.webp']
}
export const INTERIOR_PHOTOS = ['/images/stories/interior-black.webp', '/images/stories/video-touchscreen.webp', '/images/stories/video-cabin-open-road.webp', '/images/stories/video-night-cabin.webp']

/** Stok ve karşılaştırma sayfalarının kullandığı kısa renk adları. */
export const PAINT_NAMES: Record<string, string> = { ...NAMES, white: 'Pearl White' }

export const trimsOf = (slug: string): DesignTrim[] => DESIGNS[slug] ?? MODEL_Y
/** Giriş sürümünün vergisiz ve boyasız fiyatı; katalogdaki vergili fiyattan bulunur. */
export function entryPrice(basePrice: number, trims: DesignTrim[]): number {
  const first = trims[0]
  return first ? netPrice(basePrice, first.taxRate) - (first.paints[0]?.price ?? 0) : basePrice
}
/** Sürümün, sayfa açıldığında seçili olan renk ve jantla vergiler dahil fiyatı. */
export const trimTotal = (basePrice: number, trims: DesignTrim[], trim: DesignTrim): number =>
  Math.round(quoteCar(entryPrice(basePrice, trims) + trim.price + (trim.paints[0]?.price ?? 0), trim.taxRate).total)
