import type { BrochurePage, LeadField, LeadFormConfig, StoryStat } from '~~/types'

const facts: StoryStat[] = [{ value: '65+', label: 'Ülke' }, { value: '10 GWh+', label: 'Kurulu Kapasite' }, { value: '1.500+', label: 'Tesis' }]
const contact: LeadField[] = [
  { key: 'firstName', label: 'Adı', autocomplete: 'given-name' }, { key: 'lastName', label: 'Soyadı', autocomplete: 'family-name' }, { key: 'email', label: 'E-posta Adresi', kind: 'email', autocomplete: 'email' }, { key: 'phone', label: 'Telefon Numarası', kind: 'tel', autocomplete: 'tel' },
  { key: 'company', label: 'Şirket Adı', autocomplete: 'organization' }, { key: 'role', label: 'Rol', autocomplete: 'organization-title', optional: true }, { key: 'city', label: 'İl', autocomplete: 'address-level1' }, { key: 'zip', label: 'Posta Kodu', kind: 'zip', autocomplete: 'postal-code' },
  { key: 'notes', label: 'Projenizi kısaca anlatın', kind: 'textarea' }, { key: 'news', label: 'Tesla Güncellemelerini Al', kind: 'checkbox' }
]

export const utilitiesPage: BrochurePage = {
  compact: true, title: 'Cihazlar', subtitle: 'Elektrik Şebekeleri İçin Enerji Depolama', description: 'Elektrik şirketleri için Megapack, şebeke yazılımları ve tamamlanmış projeler.',
  image: '/images/stories/megapack-field.webp', actions: [{ label: 'Bize Ulaşın', href: '#form' }], facts,
  blocks: [
    { type: 'text', large: true, title: 'Ölçek için Tasarlandı', text: 'Güneş ve rüzgâr her zaman ihtiyaç anında üretmez. Büyük bataryalar fazla enerjiyi saklar, talep yükselince saniyeden kısa sürede şebekeye verir.' },
    { type: 'media', title: 'Megapack ile Tanışın', text: 'Fabrikada birleştirilen, sahaya hazır gelen batarya sistemi.', image: '/images/stories/megapack-close.webp', stats: [{ value: '9,4', unit: 'MWh', label: 'Tek blokta saklanan enerji' }, { value: '4,7', unit: 'MW', label: 'İki saat boyunca güç' }, { value: '25 yıl', label: 'Varan garanti seçeneği' }], actions: [{ label: 'Ek Bilgi', href: '/models/megapack' }] },
    { type: 'split', title: '7/24 İzleme', text: 'Sahalar uzaktan izlenir. Bir ünite beklenenden farklı davranırsa ekip, siz aramadan harekete geçer.', image: '/images/pages/control-room.webp' },
    { type: 'text', large: true, title: 'Karmaşıklığı Yönetin', text: 'Donanım kadar yazılım da önemlidir: üç araç; ticareti, izlemeyi ve yerel şebekeyi yönetir.' },
    { type: 'tabs', title: 'Yazılım', items: [
      { title: 'Autobidder', text: 'Enerjiyi doğru saatte alıp satarak bataryanın gelirini artırır.', image: '/images/stories/megapack-software.webp' }, { title: 'Powerhub', text: 'Bütün sahaları tek ekrandan izler ve yönetir.', image: '/images/pages/control-wall.webp' }, { title: 'Mikro Şebeke Kontrol Ünitesi', text: 'Ana hat kesilince güneşi, bataryayı ve jeneratörü dengede tutar.', image: '/images/pages/solar-carport-aerial.webp' }
    ] },
    { type: 'media', title: 'Kullanım Alanları', text: 'Tek bir tesis aynı anda birden çok görevi üstlenebilir.', image: '/images/stories/megapack-rows.webp', shape: 'strip', layout: 'rail', items: [
      { title: 'Yan Hizmetler', text: 'Şebeke dengesini koruyan hızlı destek.' }, { title: 'Enerji Kaydırma', text: 'Öğle güneşini akşam saatlerine taşır.' }, { title: 'Döner Rezerv', text: 'Beklenmedik kesintide hazır bekleyen güç.' }, { title: 'Frekans Düzenleme', text: '50 Hz değerini milisaniyeler içinde korur.' },
      { title: 'Voltaj ve Reaktif Güç Desteği', text: 'Gerilimi istenen aralıkta tutar.' }, { title: 'İletim ve Dağıtım Desteği', text: 'Yeni hat yatırımını erteler.' }, { title: 'Hareketsizlik', text: 'Büyük türbinlerin sağladığı dengeyi yazılımla kurar.' }
    ] },
    { type: 'text', large: true, title: 'Kanıtlanmış Uzmanlık', text: 'Farklı iklimlerde ve farklı şebekelerde çalışan tesislerden üç örnek.' },
    { type: 'tabs', title: 'Vaka Çalışmaları', items: [
      { title: 'Hornsdale Güç Rezervi', text: 'Avustralya\'da bir rüzgâr santralinin yanında kurulan 150 MW\'lık batarya.', image: '/images/stories/megapack-desert.webp' }, { title: 'Holes Bay', text: 'İngiltere\'de şebekeyi dengeleyen kıyı tesisi.', image: '/images/stories/megapack-meadow.webp' }, { title: 'Kauai Island Utility Cooperative', text: 'Hawaii\'de gündüz güneşiyle akşamı aydınlatan ada projesi.', image: '/images/pages/solar-carport-aerial.webp' }
    ] }
  ],
  form: { title: 'Şebeke Ürünleri ve Hizmetleri Hakkında Sorular', fields: contact }
}

export const commercialPage: BrochurePage = {
  compact: true, title: 'Ticari Enerji', subtitle: 'İşletmenizin Elektriğini Kendiniz Yönetin', description: 'İşletmeler için güneş, batarya ve enerji yazılımı.',
  image: '/images/stories/video-solar-carport.webp', video: '/videos/solar-carport.mp4', actions: [{ label: 'Bize Ulaşın', href: '#form' }], facts,
  blocks: [
    { type: 'media', title: 'Tam Entegre', text: 'Batarya, invertör, soğutma ve yazılım aynı kabinde gelir; sahada az iş kalır.', image: '/images/stories/megapack-unit.webp', actions: [{ label: 'Ek Bilgi', href: '/models/megapack' }] },
    { type: 'split', title: '7/24 İzleme', text: 'Sistem günün her saati uzaktan izlenir, performans raporu düzenli olarak size ulaşır.', image: '/images/pages/control-room.webp', reverse: true },
    { type: 'text', large: true, title: 'Karmaşıklığı Yönetin', text: 'Yazılım tüketiminizi öğrenir ve en ucuz saatleri sizin yerinize kollar.' },
    { type: 'tabs', title: 'Yazılım', items: [
      { title: 'Powerhub', text: 'Üretimi, tüketimi ve bataryayı canlı gösterir.', image: '/images/pages/control-wall.webp' }, { title: 'Opticaster', text: 'Tarifeyi ve hava durumunu okuyarak şarj saatini seçer.', image: '/images/stories/megapack-software.webp' }, { title: 'Mikro Şebeke Kontrol Ünitesi', text: 'Kesintide tesisi şebekeden ayırıp çalıştırmaya devam eder.', image: '/images/pages/solar-carport-aerial.webp' }
    ] },
    { type: 'media', title: 'Tasarrufları Artırın', text: 'Batarya, faturanızın farklı kalemlerini aynı anda düşürür.', image: '/images/pages/solar-carport-aerial.webp', shape: 'half', layout: 'rail', items: [
      { title: 'Peak Shaving', text: 'En yüksek çekişi bataryadan karşılayarak güç bedelini azaltır.' }, { title: 'Yük Kaydırma', text: 'Ucuz saatte dolar, pahalı saatte kullanılır.' }, { title: 'Talep Yanıtı', text: 'Şebeke istediğinde tüketimi kısıp gelir sağlar.' }, { title: 'Backup Güç', text: 'Kesintide önemli hatları ayakta tutar.' },
      { title: 'Solar İç Tüketim', text: 'Çatıdaki üretimin daha büyük bölümünü kendiniz kullanırsınız.' }, { title: 'Şebeke Hizmetleri', text: 'Boş kapasiteyi şebekeye sunar.' }, { title: 'Mikro Şebeke', text: 'Uzak tesislere kendi şebekesini kurar.' }
    ] },
    { type: 'text', large: true, title: 'Değeri En Üst Düzeye Çıkarın', text: 'Ulaşımdan üretime iki farklı işletme aynı teknolojiden yararlanıyor.' },
    { type: 'tabs', title: 'Vaka Çalışmaları', items: [
      { title: 'Kintetsu Railway', text: 'Japonya\'da bir demiryolu, kesintide trenleri en yakın istasyona bataryayla ulaştırıyor.', image: '/images/stories/megapack-block.webp' }, { title: 'Sierra Nevada Brewing', text: 'Kaliforniya\'da bir içecek üreticisi güneş enerjisini akşam vardiyasına taşıyor.', image: '/images/stories/megapack-build.webp' }
    ] }
  ],
  form: { title: 'Ticari Ürünler ve Hizmetler Hakkında Sorular', fields: [...contact.slice(0, 2), { key: 'prefer', label: 'İletişim Tercihi', kind: 'select', options: ['E-posta', 'Telefon'] }, ...contact.slice(2)] }
}

export const energyPartnerForm: LeadFormConfig = {
  title: 'Tesla ile Ortaklık Yapın', text: 'Powerwall ve şarj ürünlerini kuran sertifikalı ekiplerin arasına katılın.',
  fields: [
    { key: 'area', label: 'Çalışma alanı', kind: 'select', options: ['Powerwall', 'Şarj', 'Powerwall ve Şarj'], wide: true },
    { key: 'h1', label: 'Şirket İletişim Bilgileri', kind: 'heading' }, { key: 'firstName', label: 'Adı', autocomplete: 'given-name' }, { key: 'lastName', label: 'Soyadı', autocomplete: 'family-name' }, { key: 'email', label: 'Şirket E-posta Adresi', kind: 'email', autocomplete: 'email', wide: true }, { key: 'phone', label: 'Şirket Telefon Numarası', kind: 'tel', autocomplete: 'tel', wide: true },
    { key: 'h2', label: 'Şirket Ayrıntıları', kind: 'heading' }, { key: 'company', label: 'Şirket Adı', autocomplete: 'organization', wide: true }, { key: 'line1', label: 'Adres Satırı 1', autocomplete: 'address-line1', wide: true }, { key: 'line2', label: 'Adres Satırı 2', autocomplete: 'address-line2', wide: true, optional: true }, { key: 'district', label: 'İlçe', autocomplete: 'address-level2' }, { key: 'city', label: 'İl', autocomplete: 'address-level1' }, { key: 'zip', label: 'Posta Kodu', kind: 'zip', autocomplete: 'postal-code' }
  ]
}
