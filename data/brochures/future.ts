import type { BrochurePage } from '~~/types'

export const weRobotPage: BrochurePage = {
  compact: true, title: 'Gelecek Otonomide', subtitle: 'We, Robot', description: 'Robotaxi, Robovan ve Tesla Optimus: sürücüsüz ulaşımın ve robotların geleceği.', image: '/images/pages/night-street.webp',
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
