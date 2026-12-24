import type { BrochurePage } from '~~/types'

export const weRobotPage: BrochurePage = {
  title: 'Gelecek Otonomide', subtitle: 'We, Robot', description: 'Robotaxi, Robovan ve Tesla Optimus: sürücüsüz ulaşımın ve robotların geleceği.', image: '/images/pages/night-street.webp',
  blocks: [
    { type: 'media', title: 'Etkinlik Özeti', text: 'Direksiyonsuz bir taksi, yirmi kişilik bir minibüs ve insan boyunda bir robot aynı gece sahneye çıktı.', image: '/images/stories/video-robot.webp', video: '/videos/robot.mp4', shape: 'full', layout: 'rail', items: [
      { title: 'Zaman Sizin Olsun', text: 'Yolda geçen saatler okumaya, dinlenmeye ve sohbete kalır.' }, { title: 'Daha Az Park Yeri', text: 'Sürekli çalışan araçlar şehirlerde yeşil alan açar.' }, { title: 'Herkes İçin Ulaşım', text: 'Ehliyeti olmayanlar da kapıdan kapıya yolculuk eder.' }
    ] },
    { type: 'text', large: true, title: 'Herkes için Otonomi', text: 'Üç ürün, aynı yapay zekâ: kamerayla gören, öğrendikçe gelişen bir sistem.' },
    { type: 'tabs', title: 'Herkes için Otonomi', items: [
      { title: 'Robotaxi', text: 'İki kişilik, direksiyonu ve pedalı olmayan elektrikli taksi.', image: '/images/pages/night-street.webp' }, { title: 'Robovan', text: 'Yirmi yolcuya ya da yüke yer açan sürücüsüz araç.', image: '/images/stories/video-night-cabin.webp', video: '/videos/night-cabin.mp4' }, { title: 'Tesla Optimus', text: 'Tekrarlayan ve yorucu işleri üstlenmesi için geliştirilen insansı robot.', image: '/images/pages/robot-portrait.webp' }
    ] }
  ],
  form: { title: 'Otonominin Geleceğini Keşfedin', text: 'Gelişmelerden haberdar olmak için bilgilerinizi bırakın.', fields: [
    { key: 'firstName', label: 'Adı', autocomplete: 'given-name' }, { key: 'lastName', label: 'Soyadı', autocomplete: 'family-name' }, { key: 'email', label: 'E-posta Adresi', kind: 'email', autocomplete: 'email' }, { key: 'phone', label: 'Telefon', kind: 'tel', autocomplete: 'tel', optional: true }, { key: 'zip', label: 'Posta Kodu', kind: 'zip', autocomplete: 'postal-code' }
  ] },
  closing: { title: 'Gelecek Otonomide', text: 'Bugünün sürüş desteğini kendiniz deneyin.', image: '/images/stories/video-drive-assist.webp', actions: [{ label: 'Tesla\'yı Deneyimleyin', href: '/drive' }] }
}

export const safetyPage: BrochurePage = {
  title: 'Araç Güvenlik Raporu', subtitle: 'Tesla Assisted Driving', description: 'Tesla Assisted Driving ile kat edilen yol, çarpışma verileri ve güvenlik özellikleri.',
  image: '/images/stories/video-drive-assist.webp', video: '/videos/drive-assist.mp4', actions: [{ label: 'Ek Bilgi', href: '/models/model-3#guvenlik' }],
  blocks: [
    { type: 'stats', items: [{ value: '31,1', unit: 'milyar km', label: 'Kat Edilen Kilometre' }, { value: '12,4', unit: 'milyar km', label: 'Şehirde Kat Edilen Kilometre' }] },
    { type: 'media', title: 'Tesla Assisted Driving Sizi Daha Güvende Tutar', text: 'Sistem etkinken, ortalama sürücüye göre çarpışmalar arasında geçen yol belirgin biçimde uzuyor.', image: '/images/stories/video-steering.webp', video: '/videos/steering.mp4', stats: [{ value: '9x', label: 'büyük çarpışmalarda düşüş' }, { value: '4,1x', label: 'küçük çarpışmalarda düşüş' }, { value: '6x', label: 'otoyol dışı çarpışmalarda düşüş' }] },
    { type: 'media', title: 'Tesla Her Şeyi Görebilir', text: 'Sekiz kamera aracın çevresini 360 derece izler, yorulmaz ve gözünü yoldan ayırmaz.', image: '/images/stories/video-touchscreen.webp', video: '/videos/touchscreen.mp4', items: [
      { title: 'Ön Kameralar', text: 'Uzaktaki araçları, yayaları ve ışıkları önceden fark eder.' }, { title: 'Kör Nokta İzleme', text: 'Şerit değiştirirken yan kamerayı ekrana getirir.' }, { title: 'Arka Görüş', text: 'Geri manevrada çevreyi geniş açıyla gösterir.' }
    ] },
    { type: 'media', title: 'Dünyanın En Güvenlisi Olacak Şekilde Tasarlandı', text: 'Güvenlik, kaza olmadan önce başlar ve kazadan sonra da sürer.', image: '/images/stories/model-3-road.webp', layout: 'cards', items: [
      { title: 'Pasif Güvenlik', text: 'Dayanıklı yolcu bölmesi, ezilme alanları ve ön, yan, perde hava yastıkları.' }, { title: 'Aktif Güvenlik', text: 'Otomatik acil fren, şeritten çıkma uyarısı ve çarpışma uyarısı.' }, { title: 'Yangın Güvenliği', text: 'Bölmeli batarya yapısı ve ısıyı yolcudan uzaklaştıran tasarım.' }
    ] },
    { type: 'media', title: 'Hayatları Kurtarır', text: 'Amerika\'da her sürücünün bu düzeyde korunması durumunda bir yılda önlenebilecek kayıplar.', image: '/images/stories/model-s-road.webp', shape: 'strip', stats: [{ value: '32.000+', label: 'can kaybı' }, { value: '1.900.000+', label: 'yaralanma' }] },
    { type: 'text', large: true, title: 'Kazaların Nedenleri', text: 'Amerika\'da ölümlü kazaların yaklaşık %30\'unda alkol, %29\'unda aşırı hız payı var (NHTSA, 2023). Dikkati dağılmayan bir yardımcı bu hataların çoğunu önleyebilir.' },
    { type: 'accordion', title: 'Yöntem ve sık sorulanlar', items: [
      { title: 'Çarpışma Tanımı', text: 'Hava yastığının ya da kemer gergisinin çalıştığı olaylar büyük çarpışma sayılır.', image: '/images/stories/video-drive-assist.webp' }, { title: 'Çarpışma Sınıflandırması', text: 'Çarpışmadan önceki son beş saniyede sistem etkinse olay bu gruba yazılır.', image: '/images/stories/video-steering.webp' },
      { title: 'Araç kendi kendine mi gidiyor?', text: 'Hayır. Sürücü her an yola bakmalı ve denetimi devralmaya hazır olmalıdır.', image: '/images/stories/video-cabin-open-road.webp' }, { title: 'Veriler nereden geliyor?', text: 'Sayılar Tesla\'nın yayımladığı rapordaki değerlerdir; bu ödevde sabit metin olarak yer alır.', image: '/images/pages/control-wall.webp' }
    ] }
  ],
  closing: { title: 'Tesla Assisted Driving Hakkında Ek Bilgi', text: 'Teknolojiyi direksiyon başında deneyin.', image: '/images/stories/model-y-road.webp', actions: [{ label: 'Test sürüşü', href: '/drive' }] }
}
