import type { StoryBlock } from '~~/types'

/** Örnek ilanlar; başvuru alınmaz. */
export const JOBS = [
  { title: 'Üretim Teknisyeni', team: 'Üretim', city: 'Berlin' }, { title: 'Hat Bakım Uzmanı', team: 'Üretim', city: 'Berlin' }, { title: 'Servis Teknisyeni', team: 'Servis', city: 'İstanbul' }, { title: 'Gezici Servis Uzmanı', team: 'Servis', city: 'Ankara' },
  { title: 'Bilgisayarlı Görü Mühendisi', team: 'Yapay Zeka', city: 'Palo Alto' }, { title: 'Gömülü Yazılım Mühendisi', team: 'Araç Yazılımı', city: 'Amsterdam' }, { title: 'Hücre Süreç Mühendisi', team: 'Hücre Mühendisliği', city: 'Austin' }, { title: 'Satış Danışmanı', team: 'Satış', city: 'İstanbul' }, { title: 'Yazılım Stajyeri', team: 'Stajlar', city: 'İstanbul' }
]

export const careerBlocks: StoryBlock[] = [
  { type: 'text', large: true, title: 'Misyonumuzun Bir Parçası Olun', text: 'Temiz enerjiyi ve akıllı makineleri herkesin ulaşabileceği hâle getirmek için farklı ülkelerden ekipler aynı sorun üzerinde çalışır.' },
  { type: 'media', title: 'Yenilikçi Ürünler Üzerinde Çalışın', text: 'Arabadan robota, tasarımdan üretime.', image: '/images/pages/factory-robot.webp', shape: 'half', layout: 'rail', items: [
    { title: 'Araç Serisi', text: 'Milyonlarca sürücünün her gün kullandığı araçları geliştirin.' }, { title: 'Megapack', text: 'Şehirleri besleyen bataryaları üretin.' }, { title: 'Robotaxi', text: 'Sürücüsüz ulaşımın kurallarını birlikte yazın.' }, { title: 'Tesla Assisted Driving', text: 'Kamerayla gören bir sistemi eğitin.' }, { title: 'Optimus', text: 'İnsan boyunda bir robota iş yapmayı öğretin.' }
  ] },
  { type: 'text', large: true, title: 'Öne Çıkan Departmanlar', text: 'İlginizi çeken alanı seçin, ardından açık rollere bakın.' },
  { type: 'accordion', title: 'Öne Çıkan Departmanlar', items: [
    { title: 'Üretim', text: 'Fabrikayı da bir ürün gibi tasarlar, her gün biraz daha hızlandırırsınız.', image: '/images/pages/factory-engineer.webp' }, { title: 'Servis', text: 'Arızayı bulur, sahibini yola geri gönderirsiniz.', image: '/images/pages/car-advisor-photo.webp' }, { title: 'Yapay Zeka', text: 'Robotların ve araçların çevresini anlamasını sağlarsınız.', image: '/images/pages/robot-portrait.webp' },
    { title: 'Araç Yazılımı', text: 'Kodunuz bir gecede milyonlarca araca ulaşır.', image: '/images/stories/video-touchscreen.webp' }, { title: 'Hücre Mühendisliği', text: 'Bataryanın kalbini daha ucuz ve daha dayanıklı yaparsınız.', image: '/images/pages/battery-cells.webp' }
  ] },
  { type: 'media', title: 'Tesla\'da Yaşam', text: 'Kısa toplantı, hızlı karar, gerçek sorumluluk.', image: '/images/pages/lab-engineers.webp', shape: 'half', items: [{ title: 'İş Birliği Ortamı', text: 'Tasarımcı, mühendis ve teknisyen aynı masada çalışır.' }, { title: 'Yardımlar', text: 'Sağlık sigortası, hisse programı ve aile desteği.' }] },
  { type: 'split', title: 'Kariyerinize İvme Kazandırın', text: 'Stajlar üç aydan bir yıla kadar sürer. Öğrenciler gerçek projelerde, bir mentorla birlikte çalışır.', image: '/images/pages/control-room.webp' }
]
