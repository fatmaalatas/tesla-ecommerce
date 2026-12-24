import type { BrochurePage, LeadField } from '~~/types'

const PERSON: LeadField[] = [
  { key: 'firstName', label: 'Adı', autocomplete: 'given-name' }, { key: 'lastName', label: 'Soyadı', autocomplete: 'family-name' },
  { key: 'phone', label: 'Telefon Numarası', kind: 'tel', autocomplete: 'tel' }, { key: 'email', label: 'E-posta Adresi', kind: 'email', autocomplete: 'email' }
]

export const fleetPage: BrochurePage = {
  title: 'Tesla for Business', subtitle: 'Sıfır Sürüş Emisyonu, Düşük Sahip Olma Maliyeti',
  description: 'İşletmeler için elektrikli şirket araçları, filo yönetimi, servis ve şarj.',
  image: '/images/pages/fleet-desert.webp', actions: [{ label: 'Bize Ulaşın', href: '#form' }],
  blocks: [
    { type: 'media', title: 'Daha İyi Bir Filo Oluşturun', text: 'Elektrikli bir filo yakıt ve bakım giderini azaltır, sürücünün gününü kolaylaştırır.', image: '/images/pages/parking-aerial.webp', alt: 'Park yerindeki araçların kuş bakışı görünümü', shape: 'half', items: [
      { title: 'İşletme Avantajları', text: 'Daha az servis, öngörülebilir gider ve yıllar içinde değerini koruyan araçlar.' },
      { title: 'Sürücü Avantajları', text: 'Sessiz kabin, geniş ekran ve her güncellemeyle yenilenen özellikler.' },
      { title: 'Topluluk Avantajları', text: 'Egzozsuz sürüş, çalıştığınız mahallenin havasını temiz tutar.' }
    ] },
    { type: 'media', title: 'Filonuza Gerçek Zamanlı Olarak Erişin', text: 'Araçların konumu, şarjı ve durumu tek ekranda.', link: { label: 'Ek Bilgi', href: '/support' }, image: '/images/stories/video-touchscreen.webp', video: '/videos/touchscreen.mp4', layout: 'rail', items: [
      { title: 'Araç Verilerini İzleyin', text: 'Konum, menzil ve kilometre bilgisi anlık olarak güncellenir.' },
      { title: 'Yönetim Platformlarını Entegre Edin', text: 'Kullandığınız filo yazılımını Tesla verilerine bağlayın.' },
      { title: 'İstediğiniz Yerden Kontrol Edin', text: 'Kapıları açın, klimayı başlatın, şarjı telefonunuzdan yönetin.' }
    ] },
    { type: 'media', title: 'Tek Yerden Filo Yönetimi', text: 'Siparişten servise kadar her adım aynı hesapta.', image: '/images/pages/control-wall.webp', shape: 'strip', layout: 'rail', items: [
      { title: 'Araç Sipariş Edin', text: 'Birden çok aracı tek seferde yapılandırın, teslimatı takip edin.' },
      { title: 'Ödemeleri Yönetin', text: 'Faturaları ve ödeme yöntemlerini bir arada görün.' },
      { title: 'Filoyu Yönetin', text: 'Araçları ekiplere atayın, sürücü ekleyip çıkarın.' },
      { title: 'Servisi Tamamlayın', text: 'Bakım randevularını araç bazında planlayın.' },
      { title: 'Filoyu İzleyin', text: 'Kullanım ve şarj raporlarını inceleyin.' },
      { title: 'Kendiniz Şarj Edin', text: 'İş yerinize şarj ünitesi kurun, erişimi siz belirleyin.' }
    ] },
    { type: 'media', title: 'Entegre Güvenlik', text: 'Çelik ağırlıklı gövde, alçak ağırlık merkezi ve çevreyi izleyen kameralar her sürücüyü aynı düzeyde korur.', image: '/images/stories/video-drive-assist.webp', video: '/videos/drive-assist.mp4', actions: [{ label: 'Güvenlik Raporunu Görüntüle', href: '/tesla-assisted-driving/safety' }] },
    { type: 'media', title: 'Seyahatin Geleceği Otonomide', text: 'Otomatik acil fren ve şeritte tutma her araçta standarttır. Sürüş desteği uzun yolda sürücünüzün yükünü hafifletir; dikkat ve kontrol yine sürücüdedir.', image: '/images/stories/video-cabin-open-road.webp', video: '/videos/cabin-open-road.mp4', link: { label: 'Ek Bilgi', href: '/tesla-assisted-driving/safety' } },
    { type: 'media', title: 'Her Yerdeki Sürücüler İçin Her Yerde Servis', text: 'Araçlarınız serviste değil, yolda olsun.', link: { label: 'Ek Bilgi', href: '/locations?type=service' }, image: '/images/pages/car-advisor-photo.webp', items: [
      { title: 'Servise Erişin', text: 'Servis merkezine gelin ya da gezici ekibi iş yerinize çağırın.' },
      { title: 'Randevunuzu Yönetin', text: 'Tarihi uygulamadan seçin, işlemi adım adım izleyin.' },
      { title: 'Kolay Bakım', text: 'Yağ değişimi yoktur; pek çok sorun yazılım güncellemesiyle çözülür.' }
    ] },
    { type: 'media', title: 'İstediğiniz Yerde Şarj Edin', text: 'İş yerinde, evde ve yolda.', image: '/images/pages/superchargers-night.webp', shape: 'half', items: [
      { title: 'Supercharge', text: 'Kısa molalarda yüzlerce kilometre menzil kazanın.', link: { label: 'Ek Bilgi', href: '/supercharger' } },
      { title: 'Evde Şarj', text: 'Sürücüleriniz güne dolu bataryayla başlasın.', link: { label: 'Ek Bilgi', href: '/home-charging' } },
      { title: 'Destination Charging', text: 'Otelde ve restoranda park ederken şarj edin.', link: { label: 'Ek Bilgi', href: '/destination-charging' } }
    ] }
  ],
  form: { title: 'Bize Ulaşın', text: 'Filonuzu anlatın, size uygun araçları birlikte belirleyelim.', fields: [
    ...PERSON, { key: 'zip', label: 'Posta Kodu', kind: 'zip', autocomplete: 'postal-code' }, { key: 'company', label: 'Şirket Adı', autocomplete: 'organization' }, { key: 'role', label: 'İş Unvanı', autocomplete: 'organization-title', optional: true },
    { key: 'sector', label: 'Sektör', kind: 'select', options: ['Araç kiralama', 'Kamu', 'Lojistik', 'Taksi ve transfer', 'Teknoloji', 'Diğer'] },
    { key: 'size', label: 'Filonuzdaki araç sayısı', kind: 'number' }, { key: 'count', label: 'Almayı düşündüğünüz araç sayısı', kind: 'number' },
    { key: 'delivery', label: 'Teslimat zamanı', kind: 'select', options: ['1 ay içinde', '3 ay içinde', '6 ay içinde', 'Henüz belli değil'] }, { key: 'payment', label: 'Ödeme yöntemi', kind: 'select', options: ['Peşin', 'Kredi', 'Kiralama'] },
    { key: 'model3', label: 'Model 3 ile ilgileniyorum', kind: 'checkbox' }, { key: 'modelY', label: 'Model Y ile ilgileniyorum', kind: 'checkbox' }, { key: 'notes', label: 'Ek Yorumlar', kind: 'textarea', optional: true }
  ] },
  closing: { title: 'Tesla for Business', text: 'Sıfır Sürüş Emisyonu, Düşük Sahip Olma Maliyeti', image: '/images/stories/model-3-road.webp', actions: [{ label: 'Ek Bilgi', href: '/models/model-y' }, { label: 'Bize Ulaşın', href: '#form' }] }
}

export const chargingPartnersPage: BrochurePage = {
  compact: true, title: 'Şarj İş Ortakları', subtitle: 'Tesisinize Wall Connector Kurun',
  description: 'Oteller, siteler ve iş yerleri için Wall Connector ve Destination Charging ortaklığı.',
  image: '/images/pages/red-car-charger.webp', actions: [{ label: 'Başlarken', href: '#form' }],
  blocks: [
    { type: 'stats', items: [{ value: '50.000+', label: 'Global Wall Connector\'lar' }, { value: '22 kW', label: 'Üç fazda en yüksek güç' }] },
    { type: 'media', title: 'Destination Charging Hizmeti Sunun', text: 'Misafiriniz yemekteyken ya da uyurken aracı şarj olsun. Tesisiniz, sürücülerin kullandığı haritada görünür.', image: '/images/stories/home-charging.webp', items: [
      { title: 'Müşteriler', text: 'Şarj noktası arayan sürücü sizi seçer ve daha uzun kalır.' }, { title: 'Sakinler', text: 'Site ve apartman sakinleri kendi park yerinde şarj eder.' }, { title: 'İşverenler', text: 'Çalışanlar gün içinde aracını iş yerinde doldurur.' }
    ] },
    { type: 'split', title: 'İşinizi Büyütün', text: 'Kullanım ücretini siz belirleyin, ünitelerin durumunu ve tüketimi tek panelden izleyin.', image: '/images/pages/red-car-charger.webp' },
    { type: 'split', title: 'Tesis Gereklilikleri', text: 'Birkaç park yeri, yeterli elektrik gücü ve ünitelerin asılacağı bir duvar ya da ayak yeterlidir. Keşif sırasında tesisatınız ölçülür.', image: '/images/stories/garage-charging.webp', reverse: true },
    { type: 'split', title: 'Kolay Kurulum', text: 'Sizi bölgenizdeki sertifikalı bir uzmanla eşleştiririz; proje, kurulum ve test tek elden tamamlanır.', image: '/images/stories/powerwall-unit.webp' }
  ],
  form: { title: 'Başlarken', text: 'Tesisinizi tanıtın, uygun çözümü önerelim.', fields: [
    ...PERSON, { key: 'contact', label: 'İletişim Türü', kind: 'select', options: ['Tesis sahibi', 'Yönetici', 'Kurulum firması'] }, { key: 'site', label: 'Tesis Adı', autocomplete: 'organization' },
    { key: 'type', label: 'Tesis Türü', kind: 'select', options: ['Otel', 'Restoran', 'Site veya apartman', 'İş yeri', 'Otopark', 'Diğer'] }, { key: 'spots', label: 'Park Yeri Sayısı', kind: 'number' },
    { key: 'public', label: 'Otopark 7/24 halka açık mı?', kind: 'select', options: ['Evet', 'Hayır'] }, { key: 'address', label: 'Adres', autocomplete: 'street-address' }, { key: 'city', label: 'İl', autocomplete: 'address-level1' }, { key: 'zip', label: 'Posta Kodu', kind: 'zip', autocomplete: 'postal-code' },
    { key: 'web', label: 'Web Sitesi', optional: true, autocomplete: 'url' }, { key: 'stage', label: 'Proje aşaması', kind: 'select', options: ['Fikir', 'Planlama', 'İnşaat', 'Kuruluma hazır'] }, { key: 'notes', label: 'Ek Yorumlar', kind: 'textarea', optional: true }
  ] }
}

export const certifiedPage: BrochurePage = {
  title: 'Sertifikalı İkinci El Tesla Araçlar', subtitle: 'Kontrol Edildi, Yola Hazır',
  description: 'Tesla tarafından incelenmiş ikinci el araçlar, garanti ve batarya sağlığı.',
  image: '/images/stories/video-model-x-front.webp', video: '/videos/model-x-front.mp4', actions: [{ label: 'Envanteri Görüntüle', href: '/inventory?condition=used' }, { label: 'Arama Talep Et', href: '#form' }],
  blocks: [
    { type: 'media', title: 'Güvenliği ve Kalitesi Doğrulanmıştır', text: 'Her araç satışa çıkmadan önce baştan sona incelenir.', image: '/images/pages/door-handover.webp', layout: 'cards', items: [
      { title: 'İncelemeler', text: 'Gövde, kabin, fren ve lastikler yüzden fazla noktada denetlenir.' }, { title: 'Uzatılmış Garanti', text: 'Kalan fabrika garantisine ek olarak bir yıl ya da 20.000 km koruma.' },
      { title: 'Batarya Sağlığı', text: 'Bataryanın kapasitesi ölçülür, sonucu ilanda görürsünüz.' }, { title: 'Sahip Olma Maliyeti', text: 'Daha düşük fiyat, daha az bakım ve evde ucuz enerji.' }
    ] },
    { type: 'media', title: 'Tesla\'nız Gittikçe Daha İyi Oluyor', text: 'Aracın yaşı ne olursa olsun yazılımı güncel kalır.', image: '/images/stories/video-touchscreen.webp', video: '/videos/touchscreen.mp4', items: [
      { title: 'En Yeni Özelliklere Sahip Olun', text: 'Kablosuz güncellemeler gece, park hâlindeyken yüklenir. Aracınız sabaha yeni özelliklerle uyanır.' }, { title: 'Güvenlik Standart Olarak Sunulur', text: 'Çarpışma uyarısı ve otomatik acil fren her araçta bulunur; kazayı önlemeye ya da etkisini azaltmaya yardım eder.' }
    ] }
  ],
  form: { title: 'Arama Talep Et', text: 'Ne aradığınızı yazın, uygun araç bulununca konuşalım.', fields: [...PERSON, { key: 'zip', label: 'Posta Kodu', kind: 'zip', autocomplete: 'postal-code' }, { key: 'budget', label: 'Bütçeniz nedir?', kind: 'select', options: ['2 milyon ₺ altı', '2 - 3 milyon ₺', '3 - 4 milyon ₺', '4 milyon ₺ üzeri'] }] },
  closing: { title: 'Şimdi Mevcut Yerel Envanter', image: '/images/stories/model-3-dusk.webp', actions: [{ label: 'Envantere Göz At', href: '/inventory?condition=used' }] }
}

export const superchargerBusinessPage: BrochurePage = {
  title: 'İşletmeler İçin Supercharger', subtitle: 'İşletmeniz İçin Hızlı Şarj Satın Alın',
  description: 'İşletmeniz için Supercharger: nasıl çalışır, teknik özellikler ve sipariş formu.',
  image: '/images/stories/video-charge-port.webp', video: '/videos/charge-port.mp4', actions: [{ label: 'Bize Ulaşın', href: '#form' }],
  blocks: [
    { type: 'stats', items: [{ value: '80.000', unit: '+', label: 'Dünya Çapında Supercharger\'lar' }, { value: '99', unit: '%+', label: 'Çalışma Süresi' }, { value: '60', unit: 'milyon+', label: 'Yollardaki EV\'ler' }] },
    { type: 'media', title: 'Dünyanın En Büyük Hızlı Şarj Ağına Katılın', text: 'Otoparkınıza kurulan üniteler, sürücülerin zaten kullandığı haritada yerini alır. Uyumlu bütün elektrikli araçlar şarj olur, mola veren sürücü işletmenize uğrar.', image: '/images/pages/superchargers-day.webp', alt: 'Gündüz yan yana dizili şarj üniteleri', shape: 'half' },
    { type: 'media', title: 'İşletme Sahipleri için Tasarlandı', text: 'On yılı aşkın işletme deneyimi, kendi istasyonunuzda sizinle. Her şarj, ünitenin maliyetini biraz daha geri kazandırır.', image: '/images/categories/charging.webp', alt: 'Yan yana duran iki şarj ünitesi', layout: 'cards', items: [
      { title: 'Tam Donanımlı', text: 'Üzerinde kendi logonuz bulunan ünite, Tesla ağındakiyle aynı donanımı ve yazılımı kullanır. Fiyatı siz belirlersiniz, kesintiler anında bildirilir.' },
      { title: 'Daha Fazla Ziyaretçi', text: 'Konumunuz araç içi haritada görünür. Trip Planner, yolu uygun olan sürücüyü istasyonunuza yönlendirir.' },
      { title: 'Güvenilir Hizmet', text: 'İzleme, bakım ve sürücü desteği pakete dahildir; %97 çalışma süresi garanti edilir.' }
    ] },
    { type: 'media', title: 'Sürücüler İçin Tasarlandı', text: 'Sürücü nerede şarj ederse etsin aynı deneyimi bulur. Üniteler yıllar içinde kablosuz güncellemelerle yenilenir.', image: '/images/stories/video-superchargers.webp', video: '/videos/superchargers.mp4', layout: 'rail', items: [
      { title: 'Yolculuk Planlama', text: 'Rotaya istasyonunuzu ekler, bekleme süresini görür, bataryayı varmadan ısıtır.' },
      { title: 'Hızlı Şarj', text: '15 dakikada 322 kilometreye kadar menzil. Kısa bir mola yolun kalanına yeter.' },
      { title: 'Evrensel Olarak Uyumlu', text: 'Farklı markaların elektrikli araçları da aynı üniteyi kullanabilir.' }
    ] },
    { type: 'media', title: 'Nasıl Çalışır?', text: 'Başvurudan ilk şarja üç adım.', image: '/images/pages/solar-carport-aerial.webp', alt: 'Güneş panelli bir otoparkın üstten görünümü', shape: 'strip', items: [
      { title: 'Sipariş', text: 'Aşağıdaki formu doldurun. En az dört şarj yerinden başlayan küçük ya da büyük projeler desteklenir.' },
      { title: 'Kurulum', text: 'Kurulumu seçtiğiniz uzman yapar, bir tasarım mühendisi süreç boyunca size yol gösterir.' },
      { title: 'Yönet', text: 'Kullanımı, fiyatı ve geliri tek ekrandan izlersiniz. Ekipman bakımı Tesla\'nın işidir.' }
    ] },
    { type: 'media', title: 'Tüm Teknoloji', text: 'Donanım, yazılım ve servis birlikte çalışır; siz üniteyle değil müşterinizle ilgilenirsiniz.', image: '/images/stories/video-solar-carport.webp', video: '/videos/solar-carport.mp4', layout: 'rail', items: [
      { title: 'Sürekli İyileştirme', text: 'Yeni özellikler yazılım güncellemesiyle kendiliğinden gelir.' },
      { title: 'Evrensel Erişim', text: 'Sürücü istediği uygulamayla başlatır, istediği yöntemle öder.' },
      { title: 'Gerçek Zamanlı Görünürlük', text: 'Boş yer ve bekleme süresi sürücünün haritasında anlık görünür.' },
      { title: 'Bataryayı Önceden Isıtma', text: 'Soğuk havada batarya şarjdan önce uygun sıcaklığa getirilir.' },
      { title: 'Verimli Tasarım', text: 'Yerler önceden monte edilmiş gelir; bu, %15\'in üzerinde tasarruf sağlar.' },
      { title: 'Gelişmiş Güç', text: 'V4 kabin 400 - 1.000 V arasındaki araçları destekler ve her yere 500 kW\'a kadar güç verir.' }
    ] }
  ],
  form: { title: 'Bize Ulaşın', text: 'Bilgilerinizi yazın, işletmenize uygun kurulumu konuşalım.', fields: [
    { key: 'company', label: 'Şirket Adı', autocomplete: 'organization' }, { key: 'count', label: 'Supercharger Sayısı', kind: 'number' }, ...PERSON,
    { key: 'site', label: 'Tesis Türü', kind: 'select', options: ['Otel', 'Restoran', 'Alışveriş merkezi', 'Akaryakıt istasyonu', 'Otopark', 'Diğer'] }, { key: 'address', label: 'Adres', autocomplete: 'street-address' },
    { key: 'notes', label: 'Ek Yorumlar', kind: 'textarea', optional: true }
  ] },
  closing: { title: 'Şarj Etmeye Başlayın', image: '/images/pages/superchargers-night.webp', actions: [{ label: 'Bize Ulaşın', href: '#form' }] }
}
