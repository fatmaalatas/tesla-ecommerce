/** Karşılaştırma sayfasında fiyat ve performansın altındaki donanım satırları. */
export const COMPARE_SECTIONS = ['Jant Seçenekleri', 'İç Mekan', 'Koltuk', 'Ekran', 'Ses', 'Klima Kontrolleri', 'Bağlantı', 'Dış', 'Sürüş Konforu', 'Sürüş Modları', 'Sürücü Yardımı', 'Harici Güç'] as const
export type CompareSection = typeof COMPARE_SECTIONS[number]

const link = ['Grok sesli asistanı', '2 kablosuz telefon şarj cihazı', 'Hücresel veri, Wi-Fi ve Bluetooth bağlantısı', 'FM/DAB radyo']
const assist = ['Tesla Assisted Driving Basic Uyumlu']
const noOutlet = ['Yok']
const outlet = ['Şarj portundan Vehicle-to-load (Priz Adaptörü ile 230 V 16 A)']
const upper = (seats: string, wheels: string[], outside: string): Record<CompareSection, string[]> => ({
  'Jant Seçenekleri': wheels, 'İç Mekan': ['All Black İç Mekan', 'Black and White İç Mekan'],
  'Koltuk': ['İlk sıra ısıtmalı ve havalandırmalı koltuklar', 'İkinci sıra ısıtmalı koltuklar', seats],
  'Ekran': ['17" orta dokunmatik ekran', 'Sürücü göstergesi', '8" ikinci sıra dokunmatik ekran'], 'Ses': ['22 hoparlörlü ses sistemi'],
  'Klima Kontrolleri': ['Üç bölgeli klima', 'HEPA filtresi ve Biyolojik Silah Savunma Modu'], 'Bağlantı': link, 'Dış': ['Adaptif sürüş farları', outside],
  'Sürüş Konforu': ['Adaptif havalı süspansiyon'], 'Sürüş Modları': ['Sakin', 'Standart', 'Plaid'], 'Sürücü Yardımı': assist, 'Harici Güç': noOutlet
})

export const compareDetails: Record<string, Record<CompareSection, string[]>> = {
  'model-y': {
    'Jant Seçenekleri': ['18\'\' Aperture Jantlar', '19\'\' Crossflow Jantlar', '20\'\' Helix 2.0 Jantlar'], 'İç Mekan': ['All Black İç Mekan', 'Isıtmalı direksiyon simidi', 'Kapalı cam tavan'],
    'Koltuk': ['İlk sıra ısıtmalı koltuklar', 'İkinci sıra manuel katlanır koltuklar', 'Beş koltuklu iç mekan'], 'Ekran': ['16" ilk sıra QHD dokunmatik ekran'], 'Ses': ['7 hoparlörlü ses sistemi'],
    'Klima Kontrolleri': ['Dokunmatik ekrandan ayarlanan havalandırma', 'Partikül ve koku filtresi'], 'Bağlantı': [...link, '3 adet USB-C portu'], 'Dış': ['LED farlar', 'Otomatik uzun far', 'Elektrikli katlanır yan aynalar', '8 dış kamera', 'Yaklaşınca eller serbest otomatik açılma'],
    'Sürüş Konforu': ['Pasif amortisörler'], 'Sürüş Modları': ['Sakin', 'Standart'], 'Sürücü Yardımı': assist, 'Harici Güç': outlet
  },
  'model-y-premium': {
    'Jant Seçenekleri': ['19\'\' Crossflow Jantlar', '20\'\' Helix 2.0 Jantlar'], 'İç Mekan': ['All Black Premium İç Mekan', 'Elektrikli ve ısıtmalı direksiyon simidi', 'Panoramik cam tavan', 'Özelleştirilebilir ortam ışıkları'],
    'Koltuk': ['İlk sıra ısıtmalı ve havalandırmalı koltuklar', 'İkinci sıra elektrikli katlanır koltuklar', 'Beş koltuklu iç mekan'], 'Ekran': ['16" ilk sıra QHD dokunmatik ekran', '8" ikinci sıra dokunmatik ekran'], 'Ses': ['16 hoparlörlü ses sistemi'],
    'Klima Kontrolleri': ['Dokunmatik ekrandan ayarlanan havalandırma', 'HEPA filtresi ve Biyolojik Silah Savunma Modu'], 'Bağlantı': [...link, '5 adet USB-C portu'], 'Dış': ['LED ışık şeridi', 'Otomatik ve adaptif uzun farlar', 'Otomatik kararan yan aynalar', '8 dış kamera', 'Yaklaşınca eller serbest otomatik açılma'],
    'Sürüş Konforu': ['Frekansa bağlı amortisörler'], 'Sürüş Modları': ['Sakin', 'Standart'], 'Sürücü Yardımı': assist, 'Harici Güç': outlet
  },
  'model-3': {
    'Jant Seçenekleri': ['18\'\' Photon Jantlar', '19\'\' Nova Jantlar'], 'İç Mekan': ['All Black İç Mekan', 'Isıtmalı direksiyon simidi'],
    'Koltuk': ['İlk sıra ısıtmalı koltuklar', 'Beş koltuklu iç mekan'], 'Ekran': ['16" ilk sıra QHD dokunmatik ekran'], 'Ses': ['7 hoparlörlü ses sistemi'],
    'Klima Kontrolleri': ['Dokunmatik ekrandan ayarlanan havalandırma', 'Partikül ve koku filtresi'], 'Bağlantı': link, 'Dış': ['LED farlar', 'Otomatik uzun far', '8 dış kamera'],
    'Sürüş Konforu': ['Pasif amortisörler'], 'Sürüş Modları': ['Sakin', 'Standart'], 'Sürücü Yardımı': assist, 'Harici Güç': noOutlet
  },
  'model-s': upper('Beş koltuklu iç mekan', ['19\'\' Magnetite Jantlar', '21\'\' Velarium Jantlar'], 'Otomatik açılan kapı kolları'),
  'model-x': upper('Beş, altı veya yedi koltuklu iç mekan', ['20\'\' Perihelix Jantlar', '22\'\' Machina Jantlar'], 'Falcon Wing Kapılar'),
  'cybertruck': {
    'Jant Seçenekleri': ['20\'\' Cyber Jantlar'], 'İç Mekan': ['Panoramik cam tavan', 'Ortam ışıkları'], 'Koltuk': ['İlk sıra ısıtmalı ve havalandırmalı koltuklar', 'Beş koltuklu iç mekan'],
    'Ekran': ['18,5" orta dokunmatik ekran', '9,4" ikinci sıra dokunmatik ekran'], 'Ses': ['15 hoparlörlü ses sistemi'], 'Klima Kontrolleri': ['HEPA filtresi'], 'Bağlantı': link, 'Dış': ['Paslanmaz çelik gövde', 'LED ışık şeridi'],
    'Sürüş Konforu': ['Adaptif havalı süspansiyon'], 'Sürüş Modları': ['Sakin', 'Standart', 'Arazi'], 'Sürücü Yardımı': assist, 'Harici Güç': ['Kasada ve kabinde prizler']
  }
}

/** Aynı modelin ayrı sütunda karşılaştırılabilen sürümü: araç kaydının üzerine yazılan değerler. */
export const COMPARE_TRIMS = [
  { id: 'model-y-premium', of: 'model-y', drive: 'Premium Long Range Arkadan Çekiş', price: 3906000, color: 'silver', specs: { 'Menzil (WLTP)': '603 km', '0-100 km/s': '7,6 sn', '15 dk içinde supercharge': 'En fazla 257 km' } }
] as const
/** 15 dakikada eklenen menzil. */
export const QUICK_CHARGE: Record<string, string> = { 'model-y': 'En fazla 254 km', 'model-3': 'En fazla 286 km', 'model-s': 'En fazla 330 km', 'model-x': 'En fazla 267 km' }

export const TOWING: Record<string, string> = { 'model-y': '1.600 kg', 'model-3': '1.000 kg', 'model-x': '2.250 kg', 'cybertruck': '4.990 kg' }

/** Bütün modellerde bulunan özellikler; açıklamalar bu proje için yazılmıştır. */
export const INCLUDED = [
  { title: 'Garanti', text: 'Her araç, Araç Sınırlı Garantisi kapsamındadır; süreler model sayfasında yazar.' },
  { title: 'Aktif Güvenlik', text: 'Acil fren, ön çarpışma uyarısı, kör nokta uyarısı ve şeritte tutma her donanımda bulunur.' },
  { title: 'Eğlence', text: 'Park hâlindeyken dizi izleyin, oyun oynayın ya da sesli asistana aklınızdakini sorun.' },
  { title: 'Uygulamayla Uzaktan Kontrol', text: 'Aracı telefonunuzdan kilitleyin, açın ve yola çıkmadan ısıtın.' },
  { title: 'Otomatik Şarj Planlama', text: 'Rotanızdaki şarj molalarını araç kendisi yerleştirir.' },
  { title: 'Araç Kamerası ve Güvenlik Modu', text: 'Sürüşte olanı kaydeder, park hâlinde çevreyi gözler.' }
]
