import type { ModelTrim, SpecGroup, StoryBlock } from '~~/types'

/** Model sayfasındaki Premium ve Performance sekmeleri. Başlıklar ve değerler Tesla'nınkilerle aynıdır, açıklamalar bu proje için yazılmıştır. */
const img = (name: string): string => `/images/stories/${name}.webp`
const product = (name: string): string => `/images/products/${name}.webp`
const clip = (name: string) => ({ image: img(`video-${name}`), video: `/videos/${name}.mp4` })
const spec = (name: string, value: string) => ({ name, value })
const group = (title: string, ...specs: { name: string, value: string }[]): SpecGroup => ({ title, specs })
const warranty = group('Garanti', spec('Temel Araç', '4 yıl veya 80.000 km (hangisi önce gerçekleşirse)'), spec('Batarya ve Tahrik Ünitesi', '8 yıl veya 192.000 km (hangisi önce gerçekleşirse)'))
const usage = (value: string): SpecGroup => group('Güç Tüketimi', spec('Resmi Güç Tüketimi', value), spec('CO2 Emisyonları', '0 gr/km'), spec('CO2 verimlilik sınıfı', 'A'))
const charge = (added: string): SpecGroup => group('Şarj', spec('Maksimum Supercharging', 'Maksimum 250 kW'), spec('Ödeme Türü', 'Kullanım Başına Ödeme'), spec('Şarj Hızı', added))
const screens = '16" Orta Dokunmatik Ekran, 8" Arka Dokunmatik Ekran'

const autonomy: StoryBlock = {
  type: 'media', title: 'Seyahatin Geleceği Otonomide', ...clip('drive-assist'),
  text: 'Araç çevresini sürekli izler; bir engele fazla yaklaştığınızda frene yardım eder, şeritten kaydığınızda uyarır. Direksiyondaki kişi yine sizsiniz.',
  items: [
    { title: 'Tesla Assisted Driving Basic', text: 'Uzun yolda hızı ve şeridi korumaya destek olur. Gözünüz yolda, eliniz direksiyonda kalmalıdır.' },
    { title: 'Ön Kameralar', text: 'Kaldırımı ve önünüzdeki aracı ekranda görün, dar yerlere gönül rahatlığıyla girin.' },
    { title: 'Kör nokta izleme', text: 'Yan şeritte biri varsa ekran ve ışık aynı anda haber verir.' }
  ]
}
const safe = (image: string): StoryBlock => ({ type: 'media', id: 'guvenlik', title: 'Güvenliğiniz İçin Tasarlandı', image, text: 'Darbeyi emen ön ve arka bölgeler, sağlam bir yolcu kafesi ve alçak bir ağırlık merkezi. Önce kazayı önlemek, olmazsa etkisini azaltmak hedeflenir.' })

export const modelTrims: Record<string, ModelTrim[]> = {
  'model-y': [
    { id: 'base', name: 'Model Y', facts: [spec('Menzil (WLTP)', '534 km'), spec('Koltuklar', '5'), spec('Bagaj Alanı', '2.118 L')], drive: 'Arkadan Çekiş' },
    {
      id: 'premium', name: 'Premium', title: 'Model Y Premium', color: 'silver', note: 'Long Range Arkadan Çekiş değerleri gösterilmektedir.', drive: 'Arkadan Çekiş ve Dört Çeker',
      facts: [spec('Menzil (WLTP)', '603 km'), spec('0-100 km/s', '7,6 sn'), spec('15 dakikada şarj', '257 km')],
      blocks: [
        { type: 'media', id: 'tasarim', title: 'Şekilli Dış Yüzey', image: '/images/scenes/model-y.webp', text: 'Gövdedeki her kıvrımın bir görevi var: havayı yumuşakça geçirmek ve yolda dikkat çekmek.', items: [
          { title: 'Temiz Hatlar', text: 'Kaputtan bagaja kesintisiz akan yüzeyler, aracı durduğu yerde bile hareketli gösterir.' },
          { title: 'Yumuşak Sürüş', text: 'Yenilenen süspansiyon ve sessiz lastikler bozuk asfaltı kabinden uzak tutar.' },
          { title: 'Fark Yaratan Aydınlatma', text: 'Bagaj kapağına boydan boya uzanan ışık çizgisi, gece aracı uzaktan tanıtır.' }
        ] },
        { type: 'media', id: 'kolaylik', title: 'Premium Konfor', ...clip('cabin-suburb'), text: 'Cam tavanın altında beş kişilik ferah bir kabin. Arka sırada oturanlar da en az öndekiler kadar rahat eder.', items: [
          { title: 'Tüm Koltuklarda Konfor', text: 'Klimayı ve filmi hem öndeki hem arkadaki ekrandan yönetin. Koltuklar ısınır, öndekiler serinletir de.' },
          { title: 'Hacimsel Ses Düzeni', text: 'Kapıyı kapatınca dışarısı susar. Kabine yayılan hoparlörler müziği her koltuğa dengeli taşır.' },
          { title: 'Tamamen Bağlantılı', text: 'Güçlü bir hücresel bağlantı, net aramalar ve telefonunuz için kablosuz şarj yüzeyi.' }
        ] },
        { type: 'split', title: 'Geniş Depolama Alanı', text: '2.138 litrelik alan, beş kişinin bavulunu birlikte taşır. Arka koltuklar tek düğmeyle yatar, uzun eşyalar da sığar.', image: product('model-y-yan-bolme-kutusu-1') },
        { type: 'media', title: 'Her Zaman Uzaktan Erişim', image: img('model-y-road'), text: 'Telefonunuz hem anahtar hem kumanda. Aracınız kapıda da olsa başka şehirde de olsa uygulamadan ulaşırsınız.', items: [
          { title: 'Klimanızı Ayarlayın', text: 'Kabin siz binmeden istediğiniz dereceye gelsin.' },
          { title: 'Dokunarak Kilitleyin ve Kilidi Açın', text: 'Siz yokken aracı alacak kişiye birkaç dokunuşla izin verin.' },
          { title: 'Etrafınıza Dikkat Edin', text: 'Park ettiğiniz yerdeki hareketleri kameradan izleyin.' },
          { title: 'Şarjınızı İzleyin', text: 'Şarjı başlatın, durdurun, bitiş saatini belirleyin.' }
        ] },
        safe('/images/carousel-model-y.webp'), autonomy
      ],
      specGroups: [
        group('Sürüş - Dört Çeker', spec('Menzil (WLTP)', '622 km'), spec('İvmelenme', '4,6 sn 0-100 km/s'), spec('Çekiş', 'Çift Motorlu Dört Çeker'), spec('Ağırlık (Boş Kütle)', '1.997 kg')),
        group('Sürüş - Arkadan Çekiş', spec('Menzil (WLTP)', '603 km'), spec('İvmelenme', '7,6 sn 0-100 km/s'), spec('Çekiş', 'Arkadan Çekiş'), spec('Ağırlık (Boş Kütle)', '1.891 kg')),
        group('Boyutlar', spec('Bagaj', '2.138 litre'), spec('Jantlar', '19" veya 20"'), spec('Koltuk', '7 yetişkine kadar'), spec('Ekranlar', screens), spec('Yerden Yükseklik', '164 mm'), spec('Toplam Genişlik', 'Aynalar kapalı: 1.920 mm, aynalar açık: 2.129 mm'), spec('Toplam Yükseklik', '1.624 mm'), spec('Toplam Uzunluk', '4.790 mm')),
        usage('Dört Çeker 15,1 kWh/100 km, Arkadan Çekiş 14,0 kWh/100 km'), charge('15 dakikada 267 km\'ye kadar menzil ekleme'), warranty
      ]
    },
    {
      id: 'performance', name: 'Performance', title: 'Model Y Performance', color: 'black', drive: 'Dört Çeker',
      facts: [spec('Menzil (WLTP)', '580 km'), spec('0-100 km/s', '3,5 sn'), spec('Azami Hız', '250 km/s')],
      blocks: [
        { type: 'media', id: 'tasarim', title: 'Maksimum Adrenalin', ...clip('steering'), text: 'Aile aracınızın spor ayakkabı giymiş hâli. Gaza dokunduğunuz anda karşılık verir, yolun geri kalanında sakinliğini korur.' },
        { type: 'split', title: 'Daha İyi Performans', text: 'Sertleştirilen şasi ve yeni ayarlar sayesinde araç hızlı virajlarda çizgisini bozmaz.', image: '/images/collections/model-y.webp' },
        { type: 'split', title: 'Daha Fazla Enerji', text: 'Yeni batarya hücreleri aynı hacimde daha çok enerji tutar; hem hızlanır hem uzağa gidersiniz.', image: img('garage-charging'), reverse: true },
        { type: 'split', title: 'Adaptif Süspansiyon', text: 'Amortisörler yolu ve sürüşünüzü okur, saniyeler içinde sertleşir ya da yumuşar.', image: product('aero-jant-kapagi-4-lu-1') },
        { type: 'media', title: 'Geliştirilmiş Performans', image: img('model-y-road'), text: 'İşe giderken de dağ yolunda da aynı güven duygusu.', items: [
          { title: 'Gerçek Kontrol', text: 'Güç tekerleklere anlık dağıtılır. Islak ya da karlı zeminde bile araç tutunacak noktayı bulur.' },
          { title: 'Ultra Aerodinamik', text: 'Yeniden biçimlenen tamponlar ve karbon fiber rüzgârlık, yüksek hızda arka tarafı yere bastırır.' }
        ] },
        { type: 'media', id: 'kolaylik', title: 'El Yapımı İç Mekan', image: img('interior-black'), text: 'Dokunduğunuz her yüzey sürüş keyfi düşünülerek seçildi.', items: [
          { title: 'Kalite ve Konfor', text: 'Kapılarda ve ön konsolda karbon fiber ayrıntılar, yumuşak yüzeylerle bir araya gelir.' },
          { title: 'Performans İçin Hazır', text: 'Spor koltuklar virajda sizi yerinizde tutar, uzun yolda ısıtır ve serinletir.' },
          { title: 'Bir Dokunuş Uzakta', text: '16 inçlik ince çerçeveli ekran, bütün sürüş ayarlarını elinizin altına getirir.' }
        ] },
        safe('/images/carousel-model-y.webp'), autonomy
      ],
      specGroups: [
        group('Sürüş', spec('Menzil (WLTP)', '580 km'), spec('İvmelenme', '3,5 sn 0-100 km/s'), spec('Azami Hız', '250 km/s'), spec('Çekiş', 'Dört Çeker')),
        group('Boyutlar', spec('Ağırlık (Boş Kütle)', '2.033 kg'), spec('Jantlar', '21"'), spec('Koltuk', '5 yetişkin'), spec('Ekranlar', screens), spec('Yerden Yükseklik', '147 mm'), spec('Toplam Yükseklik', '1.611 mm'), spec('Toplam Uzunluk', '4.796 mm')),
        usage('16,2 kWh/100 km'), charge('15 dakikada 243 km\'ye kadar menzil ekleme'), warranty
      ]
    }
  ],
  'model-3': [
    { id: 'base', name: 'Model 3', facts: [spec('Menzil (WLTP)', '572 km'), spec('0-100 km/s', '6,2 sn'), spec('Bagaj Alanı', '682 L')], drive: 'Arkadan Çekiş' },
    {
      id: 'premium', name: 'Premium', title: 'Model 3 Premium', color: 'blue', note: 'Long Range Dört Çeker değerleri gösterilmektedir.', drive: 'Arkadan Çekiş ve Dört Çeker',
      facts: [spec('Menzil (WLTP)', '660 km'), spec('Şarj ederek 275 km\'ye kadar', '15 dk.'), spec('Çift Motor', 'AWD')],
      blocks: [
        { type: 'media', id: 'tasarim', title: 'Menzil İçin Geliştirildi', image: img('model-3-road'), text: 'İnce burun, kapalı jantlar ve düz bir alt gövde. Rüzgârla kavga etmeyen araç, aynı bataryayla daha uzağa gider.' },
        { type: 'media', id: 'kolaylik', title: 'Minimalist İç Mekan', ...clip('night-cabin'), text: 'Gözünüzü yoran hiçbir şey yok. Kalan her ayrıntı ise özenle yapıldı.', items: [
          { title: 'Premium Malzemeler', text: 'Kumaş, ahşap dokusu ve yumuşak yüzeyler kabini sıcak gösterir.' },
          { title: 'Sublime Sound', text: 'Kabini saran hoparlörler, konser salonundaki derinliği yaratır.' },
          { title: 'Arka Ekran', text: 'Arkadakiler klimalarını ve dizilerini kendileri seçer.' },
          { title: 'Havalandırmalı Koltuklar', text: 'Sıcak günlerde sırtınız serin kalır.' },
          { title: 'Kablosuz Şarj', text: 'İki telefonu yan yana bırakın, kablo aramayın.' }
        ] },
        { type: 'split', title: 'Sessiz Bir Kabin', text: 'Çepeçevre akustik cam ve yeni yalıtım, otoyol uğultusunu dışarıda bırakır.', image: img('interior-black') },
        { type: 'media', id: 'sarj', title: 'Kolay Şarj', image: img('supercharger'), text: 'Aracınız nerede duruyorsa orada enerji alabilir.', items: [
          { title: 'Evde', text: 'En rahat ve en hesaplı yol: akşam takın, sabah çıkın.', link: { label: 'Ek Bilgi', href: '/home-charging' } },
          { title: 'Yolda', text: 'Supercharger istasyonunda bir kahve molası yeter.', link: { label: 'Bizi Bul', href: '/locations?type=charger' } },
          { title: 'Park Ettiğiniz Yerde', text: 'Otel ve restoran otoparklarındaki ünitelerde vakit geçirirken dolar.', link: { label: 'Konumlar', href: '/locations' } }
        ] },
        safe('/images/scenes/model-3.webp'), autonomy
      ],
      specGroups: [
        group('Sürüş - Dört Çeker', spec('Menzil (WLTP)', '660 km'), spec('İvmelenme', '4,0 sn 0-100 km/s'), spec('Çekiş', 'Çift Motorlu Dört Çeker'), spec('Ağırlık (Boş Kütle)', '1.824 kg')),
        group('Sürüş - Arkadan Çekiş', spec('Menzil (WLTP)', '18" jantlar: 750 km, 19" jantlar: 691 km'), spec('İvmelenme', '5,2 sn 0-100 km/s'), spec('Çekiş', 'Arkadan Çekiş'), spec('Ağırlık (Boş Kütle)', '1.747 kg')),
        group('Boyutlar', spec('Bagaj', '682 litre'), spec('Jantlar', '18" veya 19"'), spec('Koltuk', '5 yetişkin'), spec('Ekranlar', screens), spec('Yerden Yükseklik', '137 mm'), spec('Toplam Genişlik', 'Aynalar kapalı: 1.933 mm, aynalar açık: 2.089 mm'), spec('Toplam Yükseklik', '1.440 mm'), spec('Toplam Uzunluk', '4.720 mm')),
        usage('Dört Çeker 14,3 kWh/100 km'), charge('15 dakikada 275 km\'ye kadar menzil eklenir'), warranty
      ]
    },
    {
      id: 'performance', name: 'Performance', title: 'Model 3 Performance', color: 'red', drive: 'Dört Çeker',
      facts: [spec('Azami Güç', '460 bg'), spec('0-100 km/s', '3,1 sn'), spec('Azami Hız', '262 km/s')],
      blocks: [
        { type: 'media', id: 'tasarim', title: 'Üst Düzey Performans', image: img('model-3-dusk'), text: 'Yeni nesil tahrik ünitesi gücü beklemeden verir, art arda hızlanmalarda da yorulmaz.' },
        { type: 'split', title: 'Ultra Duyarlı Yol Tutuşu', text: 'Uyarlanır amortisörler yolu sürekli okur; virajda dik, kasiste yumuşak kalırsınız.', image: '/images/collections/model-3.webp' },
        { type: 'split', title: 'Rekorunuzu Kırın', text: 'Pist Modu ile denge ve çekiş ayarını kendi tarzınıza göre değiştirin, tur sürenizi ekrandan izleyin.', ...clip('steering'), reverse: true },
        { type: 'media', title: 'Gelişmiş Aerodinamik', image: img('model-3-road'), text: 'Tamponlar, alt gövde ve karbon fiber rüzgârlık yüksek hızda aracı yere bastırır.', items: [
          { title: 'Dövme Performance Jantlar', text: 'Hafif 20 inç jantlar, soğutmaya yardım eden bir tasarımla gelir.' },
          { title: 'Performans Frenler', text: 'Büyük kaliperler sert ve art arda frenlerde de aynı hissi verir.' },
          { title: 'Performance Şasi', text: 'Yaylar, denge çubukları ve burçlar baştan ayarlandı.' }
        ] },
        { type: 'media', id: 'kolaylik', title: 'Premium İç Mekan', image: img('interior-black'), text: 'Hızlı bir araç rahatsız olmak zorunda değil.', items: [
          { title: 'Havalandırmalı Spor Koltuklar', text: 'Yan destekler sizi sarar, havalandırma serin tutar.' },
          { title: 'Karbon Fiber Ayrıntılar', text: 'Ön konsol ve kapılardaki dokuma, sporcu kimliğini belli eder.' },
          { title: 'Stüdyo Kalitesinde Ses', text: 'Güçlü bas, berrak ses ve her koltukta aynı denge.' },
          { title: 'Çift Ekran', text: 'Öndeki ekran sürücüye, arkadaki yolculara çalışır.' }
        ] },
        safe('/images/scenes/model-3.webp'), autonomy
      ],
      specGroups: [
        group('Sürüş', spec('Menzil (WLTP)', '600 km'), spec('İvmelenme', '3,1 sn 0-100 km/s'), spec('Azami Hız', '262 km/s'), spec('Çekiş', 'Dört Çeker'), spec('Azami Güç', '460 bg')),
        group('Boyutlar', spec('Ağırlık (Boş Kütle)', '1.851 kg'), spec('Bagaj', '682 litre'), spec('Jantlar', '20" Warp Jantlar'), spec('Koltuk', '5 yetişkin'), spec('Ekranlar', '15,4" Orta Dokunmatik Ekran, 8" Arka Dokunmatik Ekran'), spec('Yerden Yükseklik', '128 mm'), spec('Toplam Yükseklik', '1.431 mm')),
        usage('15,8 kWh/100 km'), charge('15 dakikada 243 km\'ye kadar menzil ekleme'), warranty
      ]
    }
  ]
}
