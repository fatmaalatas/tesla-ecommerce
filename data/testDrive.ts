/** Bir saatlik randevu aralıkları. */
export const DRIVE_TIMES = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00']
/** Randevu en erken yarına, en geç bu kadar gün sonrasına alınır. */
export const DRIVE_WINDOW_DAYS = 60

const LINE_UP = ['Arkadan Çekiş', 'Premium: Long Range Arkadan Çekiş', 'Premium: Long Range Dört Çeker', 'Performance: Dört Çeker']
/** Model Tercihi düğmeleri; listenin başına sayfa "Tercih Yok" ekler. */
export const DRIVE_TRIMS: Record<string, string[]> = {
  'model-y': LINE_UP, 'model-3': LINE_UP,
  'model-s': ['Dört Çeker', 'Plaid'], 'model-x': ['Dört Çeker', 'Plaid'], 'cybertruck': ['Dört Çeker', 'Cyberbeast']
}
export const DRIVE_LINES: Record<string, string> = {
  'model-y': 'Orta boy SUV: beş kişilik geniş kabin, büyük bagaj ve tek şarjla uzun menzil.',
  'model-3': 'Spor sedan: alçak gövde, çevik direksiyon ve sessiz bir kabin.',
  'model-s': 'Büyük sedan: en uzun menzil ve en güçlü hızlanma bir arada.',
  'model-x': 'Büyük SUV: şahin kanadı kapılar ve altı yetişkine kadar yer.',
  'cybertruck': 'Kamyonet: çelik gövde, havalı süspansiyon ve geniş kasa.'
}
export const DRIVE_STEPS: { icon: 'calendar' | 'check' | 'steering-wheel' | 'pin' | 'star' | 'help', text: string }[] = [
  { icon: 'calendar', text: 'Randevunuzdan 10 dakika önce gelin; sürücü belgeniz yanınızda olsun.' },
  { icon: 'check', text: 'Tesla Danışmanı girişinizi yapar ve belgenizi kontrol eder.' },
  { icon: 'steering-wheel', text: 'Koltuk, ayna ve ekran ayarlarını birlikte yapar, aracı tanırsınız.' },
  { icon: 'pin', text: 'Belirlenen güzergâhta aracı kendiniz sürersiniz.' },
  { icon: 'star', text: 'Randevunun tamamı yaklaşık 60 dakika sürer.' },
  { icon: 'help', text: 'Sürüşten sonra şarj, sipariş ve teslimat sorularınızı yanıtlarız.' }
]

/** Yerel saate göre YYYY-AA-GG; `toISOString` gece yarısından sonra bir önceki günü verebilir. */
export const toIsoDate = (d: Date): string => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const daysFromNow = (days: number, now: Date = new Date()): string => toIsoDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + days))
