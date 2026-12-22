/** Karşılaştırma sayfasında fiyat ve performansın altındaki donanım satırları. */
export const COMPARE_SECTIONS = ['Jant Seçenekleri', 'İç Mekan', 'Koltuk', 'Ekran', 'Ses', 'Klima Kontrolleri', 'Bağlantı', 'Dış'] as const
export type CompareSection = typeof COMPARE_SECTIONS[number]

const link = ['Grok sesli asistanı', '2 kablosuz telefon şarj cihazı', 'Hücresel veri, Wi-Fi ve Bluetooth bağlantısı']
const upper = (seats: string, wheels: string[], outside: string): Record<CompareSection, string[]> => ({
  'Jant Seçenekleri': wheels, 'İç Mekan': ['All Black İç Mekan', 'Black and White İç Mekan'],
  'Koltuk': ['İlk sıra ısıtmalı ve havalandırmalı koltuklar', 'İkinci sıra ısıtmalı koltuklar', seats],
  'Ekran': ['17" orta dokunmatik ekran', 'Sürücü göstergesi', '8" ikinci sıra dokunmatik ekran'], 'Ses': ['22 hoparlörlü ses sistemi'],
  'Klima Kontrolleri': ['Üç bölgeli klima', 'HEPA filtresi ve Biyolojik Silah Savunma Modu'], 'Bağlantı': link, 'Dış': ['Adaptif sürüş farları', outside]
})

export const compareDetails: Record<string, Record<CompareSection, string[]>> = {
  'model-y': {
    'Jant Seçenekleri': ['18\'\' Aperture Jantlar', '19\'\' Crossflow Jantlar', '20\'\' Helix 2.0 Jantlar'], 'İç Mekan': ['All Black İç Mekan', 'Isıtmalı direksiyon simidi', 'Kapalı cam tavan'],
    'Koltuk': ['İlk sıra ısıtmalı koltuklar', 'İkinci sıra manuel katlanır koltuklar', 'Beş koltuklu iç mekan'], 'Ekran': ['16" ilk sıra QHD dokunmatik ekran'], 'Ses': ['7 hoparlörlü ses sistemi'],
    'Klima Kontrolleri': ['Dokunmatik ekrandan ayarlanan havalandırma', 'Partikül ve koku filtresi'], 'Bağlantı': [...link, '3 adet USB-C portu'], 'Dış': ['LED farlar', 'Otomatik uzun far', 'Elektrikli katlanır yan aynalar', '8 dış kamera']
  },
  'model-3': {
    'Jant Seçenekleri': ['18\'\' Photon Jantlar', '19\'\' Nova Jantlar'], 'İç Mekan': ['All Black İç Mekan', 'Isıtmalı direksiyon simidi'],
    'Koltuk': ['İlk sıra ısıtmalı koltuklar', 'Beş koltuklu iç mekan'], 'Ekran': ['16" ilk sıra QHD dokunmatik ekran'], 'Ses': ['7 hoparlörlü ses sistemi'],
    'Klima Kontrolleri': ['Dokunmatik ekrandan ayarlanan havalandırma', 'Partikül ve koku filtresi'], 'Bağlantı': link, 'Dış': ['LED farlar', 'Otomatik uzun far', '8 dış kamera']
  },
  'model-s': upper('Beş koltuklu iç mekan', ['19\'\' Magnetite Jantlar', '21\'\' Velarium Jantlar'], 'Otomatik açılan kapı kolları'),
  'model-x': upper('Beş, altı veya yedi koltuklu iç mekan', ['20\'\' Perihelix Jantlar', '22\'\' Machina Jantlar'], 'Falcon Wing Kapılar'),
  'cybertruck': {
    'Jant Seçenekleri': ['20\'\' Cyber Jantlar'], 'İç Mekan': ['Panoramik cam tavan', 'Ortam ışıkları'], 'Koltuk': ['İlk sıra ısıtmalı ve havalandırmalı koltuklar', 'Beş koltuklu iç mekan'],
    'Ekran': ['18,5" orta dokunmatik ekran', '9,4" ikinci sıra dokunmatik ekran'], 'Ses': ['15 hoparlörlü ses sistemi'], 'Klima Kontrolleri': ['HEPA filtresi'], 'Bağlantı': link, 'Dış': ['Paslanmaz çelik gövde', 'LED ışık şeridi']
  }
}

/** Bütün modellerde bulunan özellikler; açıklamalar bu proje için yazılmıştır. */
export const INCLUDED = [
  { title: 'Aktif Güvenlik', text: 'Acil fren, ön çarpışma uyarısı, kör nokta uyarısı ve şeritte tutma her donanımda bulunur.' },
  { title: 'Eğlence', text: 'Park hâlindeyken dizi izleyin, oyun oynayın ya da sesli asistana aklınızdakini sorun.' },
  { title: 'Uygulamayla Uzaktan Kontrol', text: 'Aracı telefonunuzdan kilitleyin, açın ve yola çıkmadan ısıtın.' },
  { title: 'Otomatik Şarj Planlama', text: 'Rotanızdaki şarj molalarını araç kendisi yerleştirir.' },
  { title: 'Araç Kamerası ve Güvenlik Modu', text: 'Sürüşte olanı kaydeder, park hâlinde çevreyi gözler.' }
]
