import type { ModelStory, StoryBlock } from '~~/types'

/** Bölüm sırası, kısa başlıklar ve teknik değerler Tesla'nın sayfalarını izler; açıklama metinleri bu proje için yazılmıştır. */
const img = (name: string): string => `/images/stories/${name}.webp`
const product = (name: string): string => `/images/products/${name}.webp`

/** Kapak görseli ve videosu aynı adı taşır. */
const clip = (name: string) => ({ image: img(`video-${name}`), video: `/videos/${name}.mp4` })

/** Birden çok aracın sayfasında yer alan bölümler. */
const connected = (name: string, media: { image: string, video?: string }): StoryBlock => ({
  type: 'media', title: 'Her Zaman Bağlı', ...media,
  text: `${name} cebinizdeki uygulamayla konuşur. Nerede olursanız olun aracınıza göz atabilir, onu yola hazırlayabilirsiniz.`,
  items: [
    { title: 'Uzaktan Klima Kontrolleri', text: 'Kapıdan çıkmadan kabini ısıtın ya da serinletin. Siz oturmadan koltuğunuz hazır olur.' },
    { title: 'Telefon Anahtarı', text: 'Yaklaşın, kilit açılsın. Uzaklaşın, kapansın. Anahtarı ailenizle uygulamadan paylaşmanız yeterli.' },
    { title: 'Evcil Hayvan Modu', text: 'Kısa bir mola verdiğinizde kabin serin kalır, ekran dışarıdakilere her şeyin yolunda olduğunu söyler.' },
    { title: 'Nöbetçi Modu', text: 'Kameralar park hâlindeyken çevreyi izler, sıra dışı bir hareketi bildirir.' }
  ]
})
const assisted: StoryBlock = {
  type: 'media', title: 'Seyahatin Geleceği Otonomide', ...clip('drive-assist'),
  text: 'Sürüş destekleri şeridi, hızı ve mesafeyi sizinle birlikte izler. Kontrol her zaman sizdedir; bu özellikler aracı kendi başına süremez ve dikkatinizi yoldan ayırmamanızı gerektirir.', link: { label: 'Ek Bilgi', href: '/tesla-assisted-driving/safety' },
  items: [
    { title: 'Tesla Assisted Driving Basic', text: 'Uzun yolda aracı şeridin ortasında tutmaya yardım eder, trafiğin temposuna uyar. Şerit değiştirirken ve park ederken de size destek olur.' },
    { title: 'Ön Kameralar', text: 'Dar bir yere girerken aracın önünü ve yanlarını orta ekranda bir arada görün, kaldırımla aranızdaki payı ölçün.' },
    { title: 'Kör nokta izleme', text: 'Sinyal verdiğinizde yan şeridi ekranda gösterir, yaklaşan bir araç varsa sizi uyarır.' }
  ]
}
const safety = (image: string): StoryBlock => ({ type: 'media', id: 'guvenlik', title: 'Güvenliğiniz İçin Tasarlandı', image, text: 'Batarya zemine yerleştiği için ağırlık merkezi alçaktır; araç virajda dengesini korur, devrilme riski azalır. Güçlendirilmiş gövde çarpmanın etkisini yolcu bölümünden uzak tutar. Ön, yan ve perde hava yastıkları her koltuğu kapsar. Çevredeki kameralar ise tehlikeyi sizden önce fark edip uyarır, gerekirse frene yardım eder.', link: { label: 'Ek Bilgi', href: '/tesla-assisted-driving/safety' } })
const updates = { primary: { label: 'Güncellemeleri Al', href: '/updates' } }
/** Model S ve Model X sayfalarının ortak iç mekân, şarj ve güvenlik bölümleri. */
const nextLevel = (rear: string, comfort: string): StoryBlock => ({ type: 'media', title: 'İç Mekanda Bir Sonraki Seviye', text: 'Yatay ekran, kesintisiz bir görüş alanı ve parmaklarınızın ucundaki kumandalar.', image: img('interior-yoke'), items: [
  { title: 'Üç Ultra Duyarlı Ekran', text: 'Sürücü göstergesi, orta ekran ve arka ekran birlikte çalışır. Harita, film ve oyun aynı netlikte açılır, dokunuşlara anında yanıt verir.' },
  { title: 'Arkada Rahatlayın', text: rear },
  { title: 'Rahat Edin', text: comfort },
  { title: 'Herkes İçin Eğlence', text: 'Önde biri müzik seçerken arkada bir başkası dizisini izleyebilir. Kulaklıklar kablosuz bağlanır, kimse kimseyi rahatsız etmez.' }
] })
const spectrum = (space: { title: string, text: string }): StoryBlock => ({ type: 'media', title: 'Tam Spektrumlu Renk', ...clip('night-cabin'), text: 'Kapı panellerinden ön konsola uzanan ışık şeridi, istediğiniz renge bürünür. Gece sürüşünde göz yormayan bir tonda kalabilir, müzik açıldığında ritme uyabilir. Rengi ve parlaklığı orta ekrandan tek dokunuşla ayarlayın.', items: [
  space,
  { title: 'Her Zaman Bağlı', text: 'Birden çok cihazı aynı anda bağlayın, telefonları kablosuz şarj edin. Dizüstü bilgisayarınız için de yeterince güçlü çıkışlar her sırada elinizin altındadır.' },
  { title: 'Stüdyo Kalitesinde Ses', text: 'Kabine dağılan hoparlörler ve gürültü engelleme, her koltukta aynı dengeyi kurar.' }
] })
const triMotor: StoryBlock = { type: 'text', large: true, title: 'Üç Motor Gücü', text: 'Biri önde, ikisi arkada üç motor. Güç tekerleklere ayrı ayrı dağıtılır, araç her zeminde yola daha sıkı tutunur.' }
const goAnywhere = (added: string, range: string): StoryBlock => ({ type: 'media', id: 'sarj', title: 'İstediğiniz Yere Gidin', link: { label: 'Rotamı Bul', href: '/trips' }, image: img('supercharger'), text: 'Rotanızı girin; araç nerede duracağınızı ve ne kadar şarj olmanız gerektiğini kendisi hesaplar, bataryayı istasyona varmadan hazırlar. Kabloyu takıp kahvenizi alırsınız, ödeme hesabınızdan kendiliğinden yapılır.', stats: [
  { value: range, unit: 'km', label: range === '649' ? 'Menzil (tah.)' : 'Menzil (WLTP)' }, { value: '15', unit: 'dk.', label: `Şarj ederek ${added} km'ye kadar menzil ekleme` }, { value: '80.000', unit: '+', label: 'Global Supercharger' }
] })
const homeCharge: StoryBlock = { type: 'media', title: 'Evde Şarj Edin', image: img('home-charging'), text: 'Akşam eve gelince takın, sabah dolu bataryayla çıkın. Wall Connector elektriğin ucuz olduğu saatleri bekler, siz uyurken işini bitirir.', link: { label: 'Evde şarj hakkında ek bilgi', href: '/home-charging' } }
const standardSafety = (image: string): StoryBlock => ({ type: 'media', id: 'guvenlik', title: 'Güvenlik Standart Olarak Sunulur', image, text: 'Alçak ağırlık merkezi aracı dengede tutar, güçlendirilmiş gövde yolcu bölümünü korur. Kameralar çevreyi sürekli izler; çarpışma ve şerit uyarıları her donanımda bulunur.', stats: [
  { value: '360˚', label: 'Kameralarla çepeçevre görüş' }, { value: '250', unit: 'm', label: 'Öndeki araçları algılama mesafesi' }
], link: { label: 'Ek Bilgi', href: '/tesla-assisted-driving/safety' } })
const spec = (name: string, value: string) => ({ name, value })
const warranty = (battery: string) => ({ title: 'Garanti', specs: [spec('Temel Araç', '4 yıl veya 80.000 km'), spec('Batarya ve Tahrik Ünitesi', `8 yıl veya ${battery} km`)] })
const usage = (value: string) => ({ title: 'Güç Tüketimi', specs: [spec('Resmi Güç Tüketimi', `${value} kWh/100 km`), spec('CO2 Emisyonları', '0 gr/km'), spec('CO2 verimlilik sınıfı', 'A')] })
const superchargeS = { title: 'Şarj', specs: [spec('Maksimum Süperşarj', '250 kW')] }
const powerwallTabs = [
  { name: 'Powerwall 3', groups: [
    { title: 'Güç', specs: [spec('Enerji Kapasitesi', '13,5 kWh'), spec('Şebekeye Bağlı Güç', "Yerel koşullara göre 11,04 kW'a kadar"), spec('Backup Güç', "Yerel koşullara göre 11,04 kW'a kadar"), spec('İnvertör', '%97,5 verimlilik, 3 solar giriş')] },
    { title: 'Öne Çıkanlar', specs: [spec('Boyut (Y x G x D)', '1.105 mm x 609 mm x 193 mm'), spec('Ağırlık', '130 kg'), spec('Ölçeklenebilir', 'Ünite başına 40,5 kWh ekleme'), spec('Kurulum', '-20°C - 50°C, iç ya da dış mekan')] },
    { title: 'Garanti', specs: [spec('Süre', '10 yıl')] }
  ] },
  { name: 'Powerwall 2', groups: [
    { title: 'Güç', specs: [spec('Enerji Kapasitesi', '13,5 kWh'), spec('Sürekli Güç', "5 kW'a kadar"), spec('İnvertör', 'Panel invertörü ayrıca gerekir')] },
    { title: 'Öne Çıkanlar', specs: [spec('Boyut (Y x G x D)', '1.150 mm x 753 mm x 147 mm'), spec('Ağırlık', '114 kg'), spec('Ölçeklenebilir', '10 üniteye kadar'), spec('Kurulum', '-20°C - 50°C, iç ya da dış mekan')] },
    { title: 'Garanti', specs: [spec('Süre', '10 yıl')] }
  ] }
]

export const modelStories: Record<string, ModelStory> = {
  'model-y': {
    theme: 'light', exploreTitle: "Model Y'yi Keşfedin",
    heroImages: [
      { src: '/images/scenes/model-y.webp', mobile: '/images/scenes/model-y-mobile.webp', focus: 'center bottom' },
      { src: img('model-y-road'), mobile: img('model-y-road-mobile'), focus: 'center 35%' },
      { src: '/images/carousel-model-y.webp' }
    ],
    blocks: [
      { type: 'media', id: 'tasarim', title: 'İstediğiniz Her Şey', text: 'Hafta içi okul ve iş, hafta sonu uzun bir kaçamak. Model Y yüksek oturuşu, geniş camları ve düz zeminiyle ikisine de hazırdır. Beş kişi rahatça oturur, bavullar ve alışveriş torbaları için hâlâ yer kalır. Çift katlı camlar rüzgârı dışarıda bırakır; içeride yalnızca sohbetiniz duyulur.', ...clip('cabin-open-road'), items: [
        { title: 'Beş Kişilik Oturma Alanı', text: 'Beş yetişkin dizleri değmeden yan yana oturur, kimse arkada kalmaz.' },
        { title: 'Her Şeyi Yükleyin', text: 'Arka sıra yatınca zemin baştan sona düzleşir. Bebek arabası, kamp çadırı ya da yeni aldığınız raf; ön bagaj ve zemin altındaki göz de ufak eşyalarınızı saklar.' },
        { title: 'Yerleşin', text: 'Isıtmalı koltuklar ve direksiyon soğuk sabahları unutturur. Koltuk ayarınız profilinizde saklanır, siz binince yerine gelir.' }
      ] },
      { type: 'media', id: 'kolaylik', title: 'Bir Araçtan Daha Fazlası', text: 'Harita, müzik, iklim ve şarj aynı ekranda durur. Kablosuz güncellemelerle araca yeni özellikler eklenir; bir sabah kalktığınızda dün olmayan bir işlevi kullanmaya başlarsınız. Servise gitmeniz de gerekmez.', ...clip('touchscreen') },
      { type: 'media', title: 'Aracınızı Sinemaya Dönüştürün', text: 'Şarj beklerken ya da yağmurun dinmesini beklerken koltuğunuzu geriye yatırın ve kaldığınız bölümü açın. Ekran geniş, kabin sessiz, ses her yönden gelir.', image: '/images/campaigns/hosgeldin.webp' },
      { type: 'split', title: 'Müziğin Sesini Açın', text: 'Kabine dağılan hoparlörler her koltukta aynı dengeyi kurar. Çalma listeniz siz binince kaldığı yerden sürer.', image: img('interior-black') },
      { type: 'split', title: 'Her Yerde Oyun', text: 'Park hâlindeyken oyun kolunuzu bağlayın, orta ekranda birkaç tur atın. Çocuklar için de kısa oyunlar hazır.', image: product('model-3-ekran-koruyucu-1'), reverse: true },
      connected('Model Y', { image: img('model-y-road') }),
      { type: 'media', id: 'sarj', title: 'İhtiyacınız Olan Tüm Menzil', image: img('supercharger'), text: 'Rotanızı girin; araç nerede duracağınızı ve ne kadar şarj olmanız gerektiğini kendisi hesaplar. Batarya istasyona varmadan ısınır, böylece molanız kısa sürer.', stats: [
        { value: '15', unit: 'dk.', label: "Şarj ederek 260 km'ye kadar menzil ekleme" }, { value: '80.000', unit: '+', label: 'Global Supercharger' }, { value: '99', unit: '%', label: 'Supercharger çalışma süresi' }
      ] },
      { type: 'media', id: 'verimlilik', title: 'Benzinli Araçtan Daha Uygun Fiyat', image: img('home-charging'), link: { label: 'Ek Bilgi', href: '/charging' }, text: 'Aracın fiyatı yalnızca ilk gün ödediğiniz tutar değildir. Yakıt, yağ değişimi ve parça masrafı azaldıkça aradaki fark her ay kapanır. Evde şarj ettiğinizde bu fark daha da büyür.', items: [
        { title: 'Daha Düşük Şarj Maliyeti', text: 'Kabloyu akşam takın, şarj ucuz tarifede başlasın. Bir haftalık şehir içi yolunuz için gereken enerji, çoğu zaman tek bir depo benzinin küçük bir bölümüne mal olur.' },
        { title: 'Neredeyse Bakım Yok', text: 'Yağ, buji ve triger kayışı yoktur. Lastikleri, silecekleri ve kabin filtresini izlemeniz çoğunlukla yeter.' },
        { title: 'Değiştirilecek Daha Az Parça', text: 'Elektrik motorunda birkaç hareketli parça bulunur. Araç yavaşlarken enerjiyi bataryaya geri kazandığı için fren balataları da daha uzun ömürlü olur. Az parça, az arıza ve serviste daha az zaman demektir.' }
      ] },
      safety('/images/carousel-model-y.webp'), assisted
    ],
    specGroups: [
      { title: 'Boyutlar', specs: [spec('Ağırlık (Boş Kütle)', '1.906 kg'), spec('Bagaj', '2.118 litre'), spec('Jantlar', '18" veya 19"'), spec('Koltuk', '5 yetişkin'), spec('Ekranlar', '16" Orta Dokunmatik Ekran'), spec('Yerden Yükseklik', '164 mm'), spec('Toplam Genişlik', '1.920 mm (aynalar kapalı)'), spec('Toplam Yükseklik', '1.621 mm'), spec('Toplam Uzunluk', '4.790 mm')] },
      usage('13,1'), { title: 'Şarj', specs: [spec('Maksimum Supercharging', '175 kW'), spec('Şarj Hızı', "15 dakikada 260 km'ye kadar")] }, warranty('160.000')
    ],
    closing: { title: 'Model Y', image: img('model-y-road') }
  },
  'model-3': {
    theme: 'light', exploreTitle: "Model 3'ü Keşfedin", actions: updates,
    heroImages: [
      { src: '/images/scenes/model-3.webp', mobile: '/images/scenes/model-3-mobile.webp', focus: '78% bottom' },
      { src: img('model-3-road'), mobile: img('model-3-road-mobile'), focus: 'center 60%' },
      { src: img('model-3-dusk'), mobile: img('model-3-dusk-mobile'), focus: 'center 18%' }
    ],
    blocks: [
      { type: 'media', id: 'tasarim', title: 'En Uygun Fiyatlı Aracımız', text: 'Gereksiz her çizgi silindi. Geriye rüzgârı yaran bir gövde, sade bir kabin ve düşük kullanım gideri kaldı.', image: '/images/carousel-model-3.webp', items: [
        { title: 'Odaklı Tasarım', text: 'Düğme yerine tek bir ekran, gösterge yerine açık bir ufuk çizgisi. Dikkatinizi dağıtacak hiçbir şey yok; yalnızca yol ve siz varsınız.' },
        { title: 'Verimli Sürüş', text: 'Düşük hava direnci sayesinde aynı enerjiyle daha uzağa gidersiniz. Yavaşlarken açığa çıkan enerji bataryaya döner, şehir trafiği bile menzilinize az da olsa katkı yapar.' },
        { title: 'Minimum Bakım', text: 'Yağ değişimi ve egzoz muayenesi yok. Lastik ve filtre dışında aklınızda tutmanız gereken pek bir şey kalmaz, servis günleri takviminizden çıkar.' }
      ] },
      { type: 'media', id: 'kolaylik', title: 'Temel Özelliklerden Daha Fazlası', text: 'Her gün kullandıklarınız standart, şaşırtanlar da cabası.', ...clip('cabin-suburb') },
      { type: 'split', title: 'Konforlu Sürüş', text: 'Isıtmalı koltuklar, sakin bir ışık ve yumuşak bir süspansiyon. Uzun yolun sonunda bile dinlenmiş inersiniz.', image: img('interior-black') },
      { type: 'split', title: 'Kontrolü Devralın', text: 'Rotadan klimaya kadar her ayar orta ekranda. Sesli komut verdiğinizde elleriniz direksiyonda, gözünüz yolda kalır.', ...clip('steering'), reverse: true },
      { type: 'split', title: 'Dinleyin', text: 'Sessiz bir motor, dengeli hoparlörler. Sevdiğiniz şarkıda daha önce duymadığınız bir ayrıntı yakalayın.', image: product('model-3-konsol-duzenleyici-1') },
      connected('Model 3', { image: img('model-3-dusk') }), safety('/images/scenes/model-3.webp'), assisted
    ],
    specGroups: [
      { title: 'Boyutlar', specs: [spec('Ağırlık (Boş Kütle)', '1.772 kg'), spec('Bagaj', '682 litre'), spec('Jantlar', '18"'), spec('Koltuk', '5 yetişkin'), spec('Ekranlar', '16" Orta Dokunmatik Ekran'), spec('Yerden Yükseklik', '138 mm'), spec('Toplam Genişlik', '1.850 mm (aynalar kapalı)'), spec('Toplam Yükseklik', '1.440 mm'), spec('Toplam Uzunluk', '4.720 mm')] },
      usage('12,2'), { title: 'Şarj', specs: [spec('Maksimum Supercharging', '175 kW'), spec('Şarj Hızı', "15 dakikada 286 km'ye kadar")] }, warranty('160.000')
    ],
    closing: { title: 'Model 3', image: img('model-3-dusk') }
  },
  'model-s': {
    theme: 'light', tallHero: true, actions: updates, closing: { title: 'Model S', image: '/images/scenes/model-s.webp' },
    heroImages: [
      { src: img('model-s-road'), mobile: img('model-s-road-mobile'), focus: 'center 60%' },
      { src: '/images/scenes/model-s.webp', mobile: '/images/scenes/model-s-mobile.webp', focus: 'center' }
    ],
    blocks: [
      { type: 'stats', items: [{ value: '744', unit: 'km', label: 'Menzil (WLTP)' }, { value: '2,1', unit: 'sn', label: '0-100 km/s' }, { value: '1.020', unit: 'bg', label: 'Azami Güç' }] },
      nextLevel('Arkadaki ekrandan klimayı, müziği ve filmi yönetin. Geniş diz mesafesi ve düz zemin, uzun yolda bacaklarınızı uzatmanıza izin verir; orta kolçakta kendi kablosuz şarj alanınız durur.', 'Isıtmalı ve havalandırmalı koltuklar yazın serin, kışın sıcak kalır. Cam tavan gökyüzünü içeri alır, çift katlı camlar gürültüyü dışarıda bırakır. Süspansiyon yola göre alçalıp yükselerek bozuk zemini kabine taşımaz.'),
      spectrum({ title: 'Hepsini Depolayın', text: 'Açılan arka kapak ve yatan koltuklar, bisikleti bile sökmeden taşımanıza yeter. Ön bagaj da el bavulu için ayrılmış fazladan bir alandır.' }),
      triMotor,
      { type: 'media', title: 'Tamamen Elektrikli Performans', image: '/images/collections/model-s.webp', text: 'Güç, pedala dokunduğunuz anda gelir; vites geçişi ya da devir beklemesi yoktur. Uzun menzilli Model S ile üç motorlu Model S Plaid aynı gövdeyi paylaşır, karakterleri ayrılır.', layout: 'cards', items: [
        { title: 'Model S', text: '0-100 km/s 3,2 sn · Menzil 744 km · Azami güç 670 bg. Şehirler arası yolda daha az durmak isteyenler için.' },
        { title: 'Model S Plaid', text: '0-100 km/s 2,1 sn · Menzil 611 km · Azami güç 1.020 bg. Dört kapılı bir aracın ne kadar hızlanabileceğini merak edenler için.' }
      ] },
      { type: 'media', id: 'tasarim', title: 'Verimli Tasarım', image: '/images/scenes/model-s.webp', text: 'Havanın gövdenin üzerinden akışı, menzilin en az batarya kadar belirleyicisidir. Bu yüzden her yüzey rüzgâr düşünülerek çizildi.', items: [
        { title: 'Optimize Performans', text: 'Geniş lastikler ve gövdeye oturan jantlar, ani hızlanmada bile yola tutunmayı sürdürür. Denge bozulmadan güç asfalta iner.' },
        { title: 'Gelişmiş Aerodinamik', text: '0,23 Cd sürtünme katsayısı, bu sınıfta çok düşük bir değerdir. Kapı kolları gövdeye gömülür, alt yüzey baştan sona düzdür.' },
        { title: 'Adaptif Sürüş Farları', text: 'Farlar viraja döner, karşıdan gelen sürücünün gözünü almadan yolun kalanını aydınlatır. Gece sürüşü daha az yorar.' }
      ] },
      goAnywhere('330', '744'), homeCharge, standardSafety(img('model-s-road'))
    ],
    specGroups: [],
    specTabs: [
      { name: 'Model S Plaid', groups: [
        { title: 'Sürüş', specs: [spec('Menzil (WLTP)', '611 km'), spec('İvmelenme (0-100 km/s)', '2,1 sn'), spec('Azami Hız', '322 km/s'), spec('1/4 Mil', '9,23 sn'), spec('Güç Aktarım Mekanizması', 'Üç Motor'), spec('Azami Güç', '1.020 bg'), spec('Sürtünme Katsayısı', '0,23 Cd')] },
        { title: 'Boyutlar', specs: [spec('Ağırlık (Boş Kütle)', '2.197 kg'), spec('Bagaj', '799 litre'), spec('Jantlar', '21"')] }, usage('18'), superchargeS, warranty('240.000')
      ] },
      { name: 'Model S', groups: [
        { title: 'Sürüş', specs: [spec('Menzil (WLTP)', '744 km'), spec('İvmelenme (0-100 km/s)', '3,2 sn'), spec('Güç Aktarım Mekanizması', 'Çift Motor'), spec('Azami Güç', '670 bg')] },
        { title: 'Boyutlar', specs: [spec('Bagaj', '799 litre'), spec('Jantlar', '19" veya 21"')] }, superchargeS, warranty('240.000')
      ] }
    ]
  },
  'model-x': {
    theme: 'light', tallHero: true, actions: updates, closing: { title: 'Model X', image: img('model-x-road') },
    heroImages: [
      { src: '/images/scenes/model-x.webp', mobile: '/images/scenes/model-x-mobile.webp' },
      { src: img('model-x-road'), mobile: img('model-x-road-mobile'), focus: 'center 60%' }
    ],
    blocks: [
      { type: 'stats', items: [{ value: '649', unit: 'km', label: 'Menzil (tah.)' }, { value: '2,6', unit: 'sn', label: '0-100 km/s' }, { value: '5', unit: '+', label: 'Koltuklar' }] },
      nextLevel('Arkadaki ekrandan klimayı, müziği ve filmi yönetin. Üçüncü sırada oturanlar da kendi havalandırmasına sahiptir.', 'Isıtmalı ve havalandırmalı koltuklar her mevsim rahattır. Ön cam başınızın üstüne kadar uzanır, manzara kesilmez.'),
      spectrum({ title: 'Maksimum Konfor', text: 'Beş, altı ya da yedi koltuk. Aileniz büyüdükçe düzeni değiştirin, kaptan koltuklarının arasından üçüncü sıraya geçin.' }),
      triMotor,
      { type: 'media', title: 'Tamamen Elektrikli Performans', image: img('video-model-x-front'), video: '/videos/model-x-front.mp4', text: 'Yedi kişilik bir araç spor otomobil gibi hızlanır. Güç, pedala dokunduğunuz anda gelir; vites geçişi ya da devir beklemesi yoktur. İki sürüm aynı gövdeyi ve aynı kapıları paylaşır.', layout: 'cards', items: [
        { title: 'Model X', text: '0-100 km/s 3,9 sn · Menzil 649 km · Azami güç 670 bg. Uzun tatil yolları için.' },
        { title: 'Model X Plaid', text: '0-100 km/s 2,6 sn · Menzil 609 km · Azami güç 1.020 bg. Hızı seven aileler için.' }
      ] },
      { type: 'media', id: 'kolaylik', title: 'Maksimum Fayda İçin Tasarlandı', image: img('falcon-door'), text: 'Bavullar, bisikletler ve arkanızdaki karavan. Hepsi aynı yolculuğa sığar.', stats: [{ value: '2.675', unit: 'litre', label: 'Bagaj Kapasitesi' }, { value: '2.250', unit: 'kg', label: 'Çekme Kapasitesi' }] },
      { type: 'split', title: 'Falcon Wing Kapılar', text: 'Yukarı açılan kapılar dar park yerinde bile yer açar. Çocuk koltuğuna eğilmeden ulaşırsınız.', image: img('model-x-doors') },
      { type: 'media', id: 'tasarim', title: 'Geliştirilmiş Dış Mekan', image: '/images/scenes/model-x.webp', text: 'Büyük bir gövde, rüzgâra karşı küçük bir iz.', items: [
        { title: 'Rahat Giriş', text: 'Kapılar siz yaklaşınca açılır, çevredeki engelleri algılar ve açılma yüksekliğini ona göre ayarlar. Eliniz doluyken bile binmek kolaydır.' },
        { title: 'Adaptif Sürüş Farları', text: 'Farlar viraja döner, karşıdan gelen sürücünün gözünü almadan yolun kalanını aydınlatır. Gece sürüşü daha az yorar.' },
        { title: 'Gelişmiş Aerodinamik', text: '0,24 Cd sürtünme katsayısı, bu boyutta bir SUV için çok düşük bir değerdir. Daha az direnç, daha sessiz bir kabin ve daha uzun menzil demektir.' }
      ] },
      goAnywhere('267', '649'), homeCharge, standardSafety(img('model-x-road'))
    ],
    specGroups: [],
    specTabs: [
      { name: 'Model X Plaid', groups: [
        { title: 'Sürüş', specs: [spec('Menzil (tah.)', '609 km'), spec('İvmelenme (0-100 km/s)', '2,6 sn'), spec('Azami Hız', '262 km/s'), spec('1/4 Mil', '9,9 sn'), spec('Güç Aktarım Mekanizması', 'Üç Motor'), spec('Azami Güç', '1.020 bg'), spec('Sürtünme Katsayısı', '0,24 Cd'), spec('Çekici', '2.250 kg')] },
        { title: 'Boyutlar', specs: [spec('Ağırlık (Boş Kütle)', '2.470 kg'), spec('Bagaj', '2.675 litre'), spec('Jantlar', '20" veya 22"'), spec('Koltuk', '6 yetişkine kadar')] }, usage('19,3'), superchargeS, warranty('240.000')
      ] },
      { name: 'Model X', groups: [
        { title: 'Sürüş', specs: [spec('Menzil (tah.)', '649 km'), spec('İvmelenme (0-100 km/s)', '3,9 sn'), spec('Güç Aktarım Mekanizması', 'Çift Motor'), spec('Azami Güç', '670 bg'), spec('Çekici', '2.250 kg')] },
        { title: 'Boyutlar', specs: [spec('Bagaj', '2.675 litre'), spec('Jantlar', '20" veya 22"')] }, superchargeS, warranty('240.000')
      ] }
    ]
  },
  'cybertruck': {
    theme: 'light', tallHero: true,
    heroImages: [
      { src: img('cybertruck-mountain'), mobile: img('cybertruck-mountain-mobile'), focus: '72% bottom' },
      { src: img('cybertruck-forest'), mobile: img('cybertruck-forest-mobile'), focus: 'center 60%' },
      { src: '/images/scenes/cybertruck.webp', mobile: '/images/scenes/cybertruck-mobile.webp', focus: 'center top' }
    ],
    blocks: [
      { type: 'media', title: 'Çizilmeye Değil, Çalışmaya Yapıldı', id: 'tasarim', text: 'Boyasız çelik gövde ve sert hatlar. Şantiyeye de girer, dağ yoluna da.', image: img('cybertruck-lake'), items: [
        { title: 'Kilitli Kasa', text: 'Motorlu örtü yükünüzü yağmurdan ve meraklı gözlerden korur.' },
        { title: 'Yükselen Şasi', text: 'Kayalık yolda birkaç santim daha isteyin, süspansiyon versin.' },
        { title: 'Taşınabilir Güç', text: 'Kasadaki prizler kampı aydınlatır, el aletlerini çalıştırır.' }
      ] },
      { type: 'split', title: 'Düz Çizginin Gücü', text: 'Eğri yok, süs yok. Her yüzey bir iş görür.', image: img('cybertruck-detail') },
      connected('Cybertruck', { image: img('cybertruck-forest') }), goAnywhere('219', '547'), safety('/images/scenes/cybertruck.webp'), assisted
    ],
    specGroups: [{ title: 'Boyutlar', specs: [spec('Ağırlık (Boş Kütle)', '2.995 kg'), spec('Toplam Uzunluk', '5.683 mm'), spec('Toplam Yükseklik', '1.791 mm')] }, { title: 'Şarj', specs: [spec('Maksimum Supercharging', '325 kW')] }, warranty('240.000')]
  },
  'roadster': {
    theme: 'dark',
    actions: { primary: { label: 'Güncellemeleri Al', href: '#guncellemeler' } },
    closing: { title: 'Kendiniz Görün', image: '/images/pages/night-street.webp' },
    heroImages: [{ src: '/images/scenes/roadster.webp', mobile: '/images/scenes/roadster-mobile.webp', focus: 'center top' }],
    blocks: [
      { type: 'text', large: true, title: 'Gerçek Bir Pilot Aracı', text: 'Roadster hız için çizildi. Alçak gövdesi yolu neredeyse sıyırır, direksiyon en küçük harekete yanıt verir. Aktif aerodinamik yüzeyler hıza göre açılıp kapanır; amaç rahat bir gezinti değil, her virajda sürücüyü işin içinde tutmaktır.' },
      { type: 'tabs', title: 'Roadster ayrıntıları', items: [
        { title: 'Gizli Aerodinamik', text: 'Kanatçıklar gövdenin içinde bekler, yalnızca gerektiğinde ortaya çıkar.', image: '/images/scenes/roadster.webp' },
        { title: 'Ano White', text: 'Işığı ince bir metal parıltısıyla geri veren açık renk gövde.', image: product('roadster-poster-1') },
        { title: 'Altın Sırlı', text: 'Koyu gövdenin üzerinde sıcak bir altın tonu; ışık vurdukça derinleşir.', image: '/images/carousel-roadster.webp' },
        { title: 'Süpersonik', text: 'Tek parça gibi görünen burun, havayı yanlara ve alta böler.', image: product('roadster-model-arac-1-18-2') },
        { title: 'Kütle Kontrolü', text: 'Zemine yayılan batarya ağırlığı tekerleklerin arasında tutar.', image: '/images/collections/roadster.webp' }
      ] },
      { type: 'text', large: true, title: 'Bu Dünyaya Ait Değil', text: 'İlk Roadster bir roketle uzaya gitti. Yenisi yeryüzünde kalacak, ama soğuk gaz iticileri fikrini o roketlerden ödünç alıyor.' },
      { type: 'banner', title: 'Fiziğin Sınırlarının Ötesinde', text: 'Durduğu yerden saatte 100 kilometreye 2,1 saniye hedefi. Bu hızlanmada lastiğin tutunması tek başına yetmez; itici güç de devreye girer.', image: '/images/carousel-roadster.webp', align: 'bottom' },
      { type: 'text', large: true, title: 'Yer Çekimine Meydan Okuma', text: 'Çok modlu emiş sistemi, alttaki havayı çekerek aracı yola bastırır. Hız arttıkça araç hafiflemek yerine yere daha sıkı oturur ve virajdan daha hızlı çıkar.' },
      { type: 'media', title: 'Performance', text: 'Dört kişilik, tavanı çıkarılabilen bir spor otomobil. Buradaki değerler açıklanmış hedeflerdir; araç henüz satışta değildir.', image: product('roadster-model-arac-1-18-2'), layout: 'cards', stats: [{ value: '2,1', unit: 'sn', label: '0-100 km/s hedefi' }, { value: '400', unit: 'km/s', label: 'Azami hız hedefi' }, { value: '1.000', unit: 'km', label: 'Menzil hedefi' }], items: [
        { title: 'Thrust', text: 'Güçlü elektrik motorları ve aktif yüzeylerle günlük kullanıma da uyan sürüm.' },
        { title: 'Rocket', text: 'Soğuk gaz iticileri eklenen, pist için düşünülmüş sürüm. Açık yolda kullanılmaz.' }
      ] },
      { type: 'updates', id: 'guncellemeler', title: 'Güncellemeleri Al' }
    ],
    specGroups: []
  },
  'powerwall': {
    theme: 'dark', subtitle: 'Dünya Çapında 1 Milyondan Fazla Kurulum', heroImages: [],
    actions: { primary: { label: 'Güncellemeleri Al', href: '#guncellemeler' }, secondary: { label: 'Hemen Satın Al', href: '/product/ev-bataryasi-13-5-kwh' } },
    specTabs: powerwallTabs,
    blocks: [
      { type: 'stats', items: [{ value: '6,7', unit: 'GW', label: 'Batarya Gücü' }, { value: '17,3', unit: 'TWh', label: 'Sağlanan Enerji' }, { value: '142,9', unit: 'Milyon', label: 'Koruma Süresi (Saat)' }] },
      { type: 'tabs', title: "Powerwall'un geçmişi", items: [
        { title: '2015 – Başlangıç', text: 'İlk Powerwall bir evin duvarına asıldı.', image: product('ev-bataryasi-13-5-kwh-2') },
        { title: '2017 – Seri Üretim', text: 'Giga Nevada bantlarından düzenli olarak batarya çıkmaya başladı.', image: product('ev-bataryasi-13-5-kwh-1') },
        { title: '2023 – Yeni Nesil', text: 'Güneş panelleri doğrudan bataryaya bağlanabilir oldu.', image: '/images/carousel-powerwall.webp' },
        { title: '2025 – 1 Milyon Powerwall Ünitesi', text: 'Bir milyonuncu ünite bir müşterinin evinde çalışmaya başladı.', image: img('house-palm') }
      ] },
      { type: 'text', title: 'Evinize Güç Verin, Paradan Tasarruf Edin', text: 'Powerwall ucuz ya da bedava enerjiyi saklar, pahalı saatte kullanır. Güneş paneliniz olsun olmasın, evin elektriğini ne zaman nereden alacağınıza siz karar verirsiniz.' },
      { type: 'tabs', title: 'Powerwall ile bir gün', items: [
        { title: 'Ekstra Enerji Depolayın', text: 'Paneller güneşi elektriğe çevirir. Önce evin ihtiyacı karşılanır, artan enerji bataryaya gider ve boşa harcanmaz.', ...clip('powerwall-roof') },
        { title: 'Enerji Kullanın', text: 'Elektriğin en pahalı olduğu saatlerde ev, gündüz biriktirdiği enerjiyle çalışır. Fatura düşer, konfor aynı kalır.', image: '/images/carousel-powerwall.webp' },
        { title: 'Tasarruf Edin ve Kazanın', text: 'Powerwall alışkanlıklarınızı, hava tahminini ve tarifeyi izler; enerjiyi en kazançlı saatte kullanır.', image: '/images/scenes/powerwall.webp' }
      ] },
      { type: 'accordion', title: 'Powerwall ne kazandırır?', items: [
        { title: 'Daha Fazla Güneş Enerjisi Yakalayın', text: 'Yerleşik invertör, panellerden gelen enerjiyi doğrudan eve ve bataryaya yönlendirir. Gün içinde artan üretim, akşam yemeğinizi pişirir.', image: img('roof-aerial') },
        { title: 'Yüksek Fiyatlardan Kaçının', text: 'Tarifenizi bir kez girin. Batarya ucuz saatlerde dolar, pahalı saatlerde devreye girer.', image: product('ev-bataryasi-13-5-kwh-2') },
        { title: 'Satarak Kazanın', text: 'Kullanmadığınız enerjiyi şebekeye geri verin. Yerel kurallar izin veriyorsa bu enerji faturanızdan düşülür.', image: '/images/collections/tesla-energy.webp' }
      ] },
      { type: 'app', title: 'Maksimum Verimlilik, Daha Düşük Maliyet', text: 'Ne ürettiğinizi, ne harcadığınızı ve bataryanın durumunu uygulamadan anlık izleyin. Kesinti için ne kadar enerji ayrılacağını belirleyin, gerisini sistem ayarlasın.', items: [
        { title: 'Anlık akış', text: 'Güneş, ev, batarya ve şebeke arasındaki enerjiyi tek bakışta görün.' },
        { title: 'Kendi kuralınız', text: 'Tasarrufu mu, yedek enerjiyi mi öne alacağınızı seçin.' },
        { title: 'Fırtına hazırlığı', text: 'Kötü hava yaklaşırken batarya kendini doldurur ve size haber verir.' }
      ] },
      { type: 'banner', title: 'İhtiyaç Duyduğunuzda Yanınızda Olan Enerji', text: 'Soğuk gecelerde de hazır bekleyen bir enerji kaynağı.', image: img('house-snow'), align: 'top' },
      { type: 'text', title: 'Güneş Enerjisiyle Şarj Edin', text: 'Kesinti uzun sürse bile paneller her sabah bataryayı yeniden doldurur. Buzdolabı soğutmayı, internet çalışmayı sürdürür. Elektrikli aracınız varsa o da güneşten payını alır; ihtiyacınız büyürse yeni üniteler ekleyebilirsiniz.' },
      { type: 'updates', id: 'guncellemeler', title: 'Güncellemeleri Al' }
    ],
    specGroups: [],
    closing: { title: 'Her Şeye Güç Verin', text: 'Ev bataryasını sepete ekleyin ya da haberleri e-postayla alın.' }
  },
  'megapack': {
    theme: 'light', brochure: true, tallHero: true, subtitle: 'Santral Ölçeğinde Enerji Depolama',
    actions: { primary: { label: 'Güncellemeleri Al', href: '#guncellemeler' }, secondary: { label: 'Ek Bilgi', href: '#sebeke' } },
    heroImages: [{ src: img('video-megapack-crew'), video: '/videos/megapack-crew.mp4', focus: '46% center' }],
    blocks: [
      { type: 'stats', items: [{ value: '>96', unit: 'GWh', label: 'Dünyada Devrede' }, { value: '99,5', unit: '%', label: 'Çalışır Durumda Kalma¹' }, { value: '', icon: 'globe', label: 'Gerçek Dünyada Test Edilmiş' }] },
      { type: 'media', id: 'sebeke', shape: 'strip', title: 'Sürdürülebilir ve Daha Güçlü Bir Şebeke Oluşturma', text: 'Güneş geceleri doğmaz, rüzgâr her saat esmez. Megapack bol olduğu saatte üretilen elektriği saklar, talep yükseldiğinde şebekeye geri verir. Böylece yedekte bekleyen fosil yakıtlı santrallere daha az iş düşer ve kesinti riski azalır.', image: img('megapack-desert'), alt: 'Çölde güneş panellerinin yanında sıralanmış batarya üniteleri' },
      { type: 'media', shape: 'strip', title: 'Endüstriyel Enerji Depolamasında Dönüşüm', text: 'Batarya, güç elektroniği ve soğutma tek kasada birleşir. Birkaç üniteyle başlayan kurulum, aynı parçalarla dev bir santrale büyüyebilir.', image: img('megapack-close'), alt: 'Beyaz batarya ünitelerinin yakından görünümü', items: [
        { title: 'Kolay Kurulum', text: 'Üniteler fabrikadan bağlantıları yapılmış olarak çıkar. Sahada yerine konur, kablosu takılır ve çalışmaya hazır olur. Montaj ve devreye alma boyunca teknik ekip yanınızdadır.' },
        { title: 'Güvenli Çalışma', text: 'Hücre sıcaklığı ve gerilim her an izlenir. Bir modülde sorun çıkarsa sistem onu ayırır, kalanlar çalışmayı sürdürür. Tasarım, yangının yayılmasını önlemeye göre yapılmıştır.' },
        { title: 'Performans İçin Geliştirilmiş', text: '25 yıla varan garanti seçeneği, kapasitenin yıllar boyunca korunmasını güvenceye alır. Uzaktan izleme ve güncellemeler, sistemi ilk günkü gibi tutar.' }
      ] },
      { type: 'media', shape: 'half', title: 'Megablock Megapack’lerden Oluşur', text: 'Megablock, birden çok Megapack ünitesini trafosu ve kumanda donanımıyla tek pakette toplar. Sahadaki bağlantı sayısı azalır, santral daha kısa sürede tamamlanır.', image: img('megapack-block'), alt: 'Çakıl zeminde yan yana duran batarya blokları', items: [
        { title: 'Güvenilir Teslimat', text: 'Hücreler birden çok tedarikçiden gelir. Bir kaynaktaki gecikme projenizi durdurmaz.' },
        { title: 'Hızlandırılmış Bağlantı', text: '1 GWh büyüklüğündeki kurulum, 20 iş gününde devreye alınabilecek şekilde planlanır.' },
        { title: 'Maksimum Güç', text: 'Tek blok 9,4 MWh enerji saklar ve iki saat boyunca 4,7 MW verir.' },
        { title: 'Verimli Depolama', text: 'Saklanan enerjinin yaklaşık %91’i geri alınır. Sistem 25 yıllık kullanım için tasarlanır.' }
      ] },
      { type: 'media', shape: 'full', layout: 'rail', title: 'Daha Fazla Güç', text: 'Kurulumun büyüklüğünü siz belirlersiniz. Aynı ünite, tek bir fabrikanın bahçesinde de bölgesel bir santralde de çalışır.', image: img('megapack-field'), alt: 'Dağların önünde geniş bir batarya santrali', items: [
        { title: 'Bağımsız Cihazlar', text: 'Şebekenin frekansını ve gerilimini dengede tutar, en yoğun saatlerde devreye girer.' },
        { title: 'Yenilenebilir Eşleştirildi', text: 'Güneş ve rüzgâr santralinin fazla üretimini saklar, bulutlu ya da durgun saatlerde kullanır.' },
        { title: 'Veri Merkezleri', text: 'Sunucuların ani güç değişimlerini karşılar, kesinti anında çalışmayı sürdürür.' },
        { title: 'Endüstriyel', text: 'Pahalı saatlerdeki tüketimi bataryaya kaydırır, üretim hattını kesintiden korur.' },
        { title: 'Mikro Şebekeler', text: 'Ana hattın ulaşmadığı ada ve yerleşimlerde kendi başına çalışan bir ağ kurar.' }
      ] },
      { type: 'media', shape: 'half', title: 'Büyük Bataryalar Üretiyoruz', text: 'Megapack, yalnızca bu iş için kurulan Megafactory tesislerinde üretilir. Hatların yan yana çalışması, artan talebe yetişmeyi ve her üniteyi yola çıkmadan önce denemeyi sağlar.', ...clip('megapack-factory'), alt: 'Batarya modüllerini taşıyan robot kollar' },
      { type: 'media', shape: 'strip', layout: 'cards', title: 'Sisteminizi Optimize Edin ve Kontrol Edin', text: 'İlk çizimden günlük işletmeye kadar her adımın bir yazılım karşılığı vardır. Ne zaman şarj olacağına, ne zaman satacağına veriye bakarak karar verirsiniz.', image: img('megapack-software'), alt: 'Enerji piyasası ve ünite izleme ekranları', items: [
        { title: 'Autobidder', text: 'Elektrik fiyatını izler, bataryadaki enerjiyi en kazançlı saatte piyasaya sunar.', link: { label: 'Ek Bilgi', href: '/contact' } },
        { title: 'Powerhub', text: 'Bütün ünitelerin durumunu tek panoda toplar, uyarıları gösterir ve uzaktan kumanda sağlar.', link: { label: 'Ek Bilgi', href: '/contact' } }
      ] },
      { type: 'media', shape: 'strip', title: 'Hızlı Hizmet, Maksimum Performans', text: 'Bakımı bize bırakabilir ya da kendi ekibinizi yetiştirebilirsiniz. İki seçenekte de performans güvencesi sürer.', image: img('megapack-service'), alt: 'Batarya ve soğutma ünitelerinin yanında bir servis teknisyeni', items: [
        { title: 'Tesla Tarafından Bakım', text: 'Planlı bakım ve arıza onarımı teknisyenlerimizin işidir. Çoğu sorun uzaktan görülür ve santral durmadan giderilir.' },
        { title: 'Tesla Sertifikalı', text: 'Kendi çalışanlarınız eğitimden geçip belge alır. Günlük bakımı onlar yapar, gerektiğinde uzmanlarımıza danışır.' }
      ] },
      { type: 'media', shape: 'strip', title: 'Ek Kaynaklar', text: 'Megapack’in şebekelerde nasıl çalıştığına yakından bakın.', image: img('megapack-rows'), alt: 'Yukarıdan görülen batarya sıraları', items: [
        { title: 'Güvenlik', text: 'Tasarım, deneme ve denetim adımları.' },
        { title: 'Şebeke Oluşturma', text: 'Santral olmadan da ayakta duran bir ağ.' },
        { title: 'Veri Merkezleri', text: 'Yapay zekâ ve bulut için kesintisiz güç.' }
      ], actions: [{ label: 'Ek Bilgi', href: '/faq' }, { label: 'Güncellemeleri Al', href: '#guncellemeler' }] },
      { type: 'media', shape: 'full', title: 'Megapack Sunar', text: 'Depolanan her birim temiz enerji, yakılmayan yakıt demektir. Megapack güneşi ve rüzgârı günün her saatinde kullanılabilir kılar, büyük ölçekli depolamayı daha çok kuruma ulaştırır.', image: img('megapack-meadow'), alt: 'Yeşil bir alanda güneş panelleri ve batarya üniteleri', link: { label: 'Ana Plan Bölüm 4\'ten ek bilgi edinin', href: '/about' }, actions: [{ label: 'Etki Raporunu Görüntüle', href: '/about' }] },
      { type: 'updates', id: 'guncellemeler', title: 'Güncellemeleri Al' },
      { type: 'notes', items: ['Bakım sözleşmesi olan sistemlerin yıllık ortalaması.', 'Bu sayfadaki değerler tanıtım amaçlı örneklerdir; metinler bu ödev için yazılmıştır.'] }
    ],
    specGroups: [],
    closing: { title: 'Sürdürülebilir Bir Şebeke Oluşturmaya Yardımcı Olma', text: 'Projeniz için bizimle iletişime geçin.', image: img('megapack-build'), action: { label: 'Bize Ulaşın', href: '/contact' } }
  }
}
