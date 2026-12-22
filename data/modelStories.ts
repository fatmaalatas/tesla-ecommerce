import type { ModelStory, StoryBlock } from '~~/types'

/** Model sayfalarının bölüm sırası Tesla'nın sayfa düzenini izler; metinler ve değerler bu proje için yazılmış örneklerdir. */
const img = (name: string): string => `/images/stories/${name}.webp`
const product = (name: string): string => `/images/products/${name}.webp`

/** Kapak görseli ve videosu aynı adı taşır. */
const clip = (name: string) => ({ image: img(`video-${name}`), video: `/videos/${name}.mp4` })

/** Bütün araçlarda ortak olan bağlantı, güvenlik ve sürüş desteği bölümleri. */
const connected = (name: string, media: { image: string, video?: string }): StoryBlock => ({
  type: 'media', title: 'Telefonunuz Yeterli', ...media,
  text: `${name} cebinizdeki uygulamayla konuşur. Nerede olursanız olun aracınıza göz atabilir, onu yola hazırlayabilirsiniz.`,
  items: [
    { title: 'Uzaktan İklimlendirme', text: 'Kapıdan çıkmadan kabini ısıtın ya da serinletin. Koltuğunuz siz oturmadan hazır olur.' },
    { title: 'Anahtarsız Giriş', text: 'Yaklaşın, kilit açılsın. Uzaklaşın, kapansın. Anahtarı ailenizle uygulamadan paylaşın.' },
    { title: 'Evcil Hayvan Konforu', text: 'Kısa bir mola verdiğinizde kabin serin kalır, ekran dışarıdakilere her şeyin yolunda olduğunu söyler.' },
    { title: 'Park Koruması', text: 'Kameralar park hâlindeyken çevreyi izler, sıra dışı bir hareketi telefonunuza bildirir.' }
  ]
})
const assisted: StoryBlock = {
  type: 'media', title: 'Yol Boyunca İkinci Bir Çift Göz', ...clip('drive-assist'),
  text: 'Sürüş destekleri şeridi, hızı ve mesafeyi sizinle birlikte izler. Kontrol her zaman sizdedir; dikkatinizi yoldan ayırmamanız gerekir.',
  items: [
    { title: 'Şerit Desteği', text: 'Uzun yolda aracı şeridin ortasında tutmaya yardım eder, trafiğin temposuna uyar.' },
    { title: 'Çevre Kameraları', text: 'Dar bir yere girerken ön, arka ve yan görüntüyü orta ekranda bir arada görün.' },
    { title: 'Kör Nokta Uyarısı', text: 'Sinyal verdiğinizde yan şeridi ekranda gösterir, yaklaşan araçlarda sizi uyarır.' }
  ]
}
const charging: StoryBlock = {
  type: 'media', title: 'Molanız Kadar Kısa Şarj', image: img('supercharger'),
  text: 'Rotanızı seçin; araç nerede, ne kadar şarj olmanız gerektiğini kendisi hesaplar ve bataryayı istasyona varmadan hazırlar.',
  items: [
    { title: 'Evde', text: 'Akşam takın, sabah dolu çıkın. Şarjı elektriğin ucuz olduğu saatlere kurun.' },
    { title: 'Yolda', text: 'Kahvenizi bitirmeden yüzlerce kilometrelik menzil kazanın.' },
    { title: 'Hedefte', text: 'Otelde, restoranda ya da iş yerinde park ettiğiniz süre şarj süreniz olsun.' }
  ]
}
const safety = (image: string, reverse = false): StoryBlock => ({ type: 'split', title: 'Önce Güvenlik', text: 'Alçak ağırlık merkezi aracı virajda dengede tutar, güçlendirilmiş gövde yolcu bölümünü korur. Ön, yan ve perde hava yastıkları her koltuğu kapsar.', image, reverse })
const warranty = { title: 'Garanti', specs: [{ name: 'Araç', value: '4 yıl veya 80.000 km' }, { name: 'Batarya ve aktarma', value: '8 yıl veya 160.000 km' }, { name: 'Yol yardımı', value: '7 gün 24 saat' }] }
const charge = (power: string, speed: string) => ({ title: 'Şarj', specs: [{ name: 'En yüksek hızlı şarj', value: power }, { name: '15 dakikada', value: speed }, { name: 'Evde şarj', value: '11 kW' }] })
const size = (length: string, height: string, weight: string) => ({ title: 'Boyutlar', specs: [{ name: 'Uzunluk', value: length }, { name: 'Yükseklik', value: height }, { name: 'Boş ağırlık', value: weight }] })
const closing = (name: string) => ({ title: `${name} Sizi Bekliyor`, text: 'Rengini ve jantını seçin ya da önce direksiyona geçip kendiniz deneyin.' })

export const modelStories: Record<string, ModelStory> = {
  'model-y': {
    theme: 'light', exploreTitle: "Model Y'yi Keşfedin",
    heroImages: [
      { src: '/images/scenes/model-y.webp', mobile: '/images/scenes/model-y-mobile.webp' },
      { src: img('model-y-road'), mobile: img('model-y-road-mobile'), focus: 'center 35%' },
      { src: '/images/carousel-model-y.webp' }
    ],
    blocks: [
      { type: 'media', title: 'Hafta İçi Şehir, Hafta Sonu Kaçamak', text: 'Yüksek oturuş, geniş cam tavan ve düz zemin. Beş kişi rahatça oturur, eşyalar için hâlâ yer kalır.', ...clip('cabin-open-road'), items: [
        { title: 'Katlanan Sıra', text: 'Arka koltuklar tek düğmeyle yatar, zemin baştan sona düzleşir.' },
        { title: 'Gizli Bölmeler', text: 'Ön bagaj ve zemin altındaki göz, şarj kablosu ile alışverişi ayrı tutar.' },
        { title: 'Sessiz Kabin', text: 'Çift katlı camlar rüzgârı dışarıda bırakır, sohbet içeride kalır.' }
      ] },
      { type: 'split', title: 'Her Şey Tek Ekranda', text: 'Harita, müzik, iklim ve şarj aynı yerde. Aradığınızı bir dokunuşla bulun, gerisini yola bırakın.', ...clip('touchscreen') },
      { type: 'split', title: 'Keyifle Dinleyin', text: 'Kabine dağılan hoparlörler her koltukta aynı dengeyi kurar.', image: product('model-y-her-mevsim-paspas-seti-1'), reverse: true },
      charging, connected('Model Y', { image: img('model-y-road') }), safety('/images/carousel-model-y.webp'), assisted
    ],
    specGroups: [size('4.790 mm', '1.624 mm', '1.990 kg'), charge('250 kW', '266 km'), warranty], closing: closing('Model Y')
  },
  'model-3': {
    theme: 'light', exploreTitle: "Model 3'ü Keşfedin",
    heroImages: [
      { src: img('model-3-road'), mobile: img('model-3-road-mobile'), focus: 'center 20%' },
      { src: '/images/scenes/model-3.webp', mobile: '/images/scenes/model-3-mobile.webp', focus: 'center bottom' },
      { src: img('model-3-dusk'), mobile: img('model-3-dusk-mobile'), focus: 'center 18%' }
    ],
    blocks: [
      { type: 'media', title: 'Azaltılmış, Eksiltilmemiş', text: 'Gereksiz her çizgi silindi. Geriye rüzgârı yaran bir gövde ve yalnızca yola odaklanan bir kabin kaldı.', ...clip('cabin-suburb'), items: [
        { title: 'Yalın Tasarım', text: 'Düğme yerine tek bir ekran, gösterge yerine açık bir ufuk çizgisi.' },
        { title: 'Verimli Sürüş', text: 'Düşük hava direnci aynı enerjiyle daha uzağa gitmenizi sağlar.' }
      ] },
      { type: 'split', title: 'Yerinize Oturun', text: 'Isıtmalı koltuklar, geniş cam tavan ve sakin bir ışık. Uzun yol, yorgunluk yapmasın.', image: img('interior-black') },
      { type: 'split', title: 'Kontrol Sizde', text: 'Rotadan klimaya kadar her ayar orta ekranda. Sesli komutla elleriniz direksiyonda kalır.', ...clip('steering'), reverse: true },
      charging, connected('Model 3', { image: img('model-3-dusk') }), safety('/images/scenes/model-3.webp', true), assisted
    ],
    specGroups: [size('4.720 mm', '1.440 mm', '1.765 kg'), charge('250 kW', '282 km'), warranty], closing: closing('Model 3')
  },
  'model-s': {
    theme: 'light', exploreTitle: "Model S'i Keşfedin", tallHero: true,
    heroImages: [
      { src: img('model-s-road'), mobile: '/images/scenes/model-s-mobile.webp', focus: 'center 60%' },
      { src: '/images/scenes/model-s.webp', mobile: img('model-s-road-mobile'), focus: 'center top' }
    ],
    blocks: [
      { type: 'stats', items: [{ value: '634', unit: 'km', label: 'Menzil' }, { value: '3,2', unit: 'sn', label: '0-100 km/s' }, { value: '250', unit: 'km/s', label: 'Azami hız' }] },
      { type: 'media', title: 'Sürücüsünü Merkeze Alan Kabin', text: 'Yatay ekran, kesintisiz bir görüş alanı ve parmaklarınızın ucundaki kumandalar. Her ayrıntı sürüş için yerleştirildi.', image: img('interior-yoke'), items: [
        { title: 'Geniş Ekran', text: 'Film, oyun ve harita aynı netlikte. Arka koltukların da kendi ekranı var.' },
        { title: 'Havalı Süspansiyon', text: 'Yola göre alçalır ya da yükselir, bozuk zemini kabine taşımaz.' },
        { title: 'Büyük Bagaj', text: 'Açılan arka kapak ve ön bagaj, uzun tatilin bavullarını kaldırır.' }
      ] },
      { type: 'split', title: 'Gece Yolculukları İçin', text: 'Yumuşak ışık ve sade göstergeler, karanlıkta gözünüzü yormaz.', ...clip('night-cabin') },
      charging, connected('Model S', { image: '/images/scenes/model-s.webp' }), safety('/images/collections/model-s.webp', true), assisted
    ],
    specGroups: [size('5.021 mm', '1.431 mm', '2.170 kg'), charge('250 kW', '320 km'), warranty], closing: closing('Model S')
  },
  'model-x': {
    theme: 'light', exploreTitle: "Model X'i Keşfedin", tallHero: true,
    heroImages: [
      { src: img('model-x-road'), mobile: img('model-x-road-mobile'), focus: 'center 60%' },
      { src: '/images/scenes/model-x.webp', mobile: '/images/scenes/model-x-mobile.webp' }
    ],
    blocks: [
      { type: 'media', title: 'Kapılar Yukarı Açılır', text: 'Dar park yerinde bile üçüncü sıraya eğilmeden geçin. Çocuk koltuğunu yerleştirmek hiç bu kadar kolay olmadı.', image: img('falcon-door'), items: [
        { title: 'Yedi Kişilik', text: 'Üç sıra koltuk, herkese kendi alanı ve kendi şarj çıkışı.' },
        { title: 'Panoramik Cam', text: 'Ön cam başınızın üstüne kadar uzanır, manzara kesilmez.' },
        { title: 'Çekme Gücü', text: 'Karavan, tekne ya da bisikletler. Tatil planınızı arkanıza takın.' }
      ] },
      { type: 'split', title: 'Dikkat Çeken Duruş', text: 'Açıldığında bir kanat, kapandığında akıcı bir gövde.', image: img('model-x-doors') },
      { type: 'split', title: 'Kaptan Koltuğu', text: 'Yatay ekran ve sade direksiyon, büyük bir aracı küçük hissettirir.', image: img('interior-yoke'), reverse: true },
      charging, connected('Model X', clip('model-x-front')), safety('/images/scenes/model-x.webp'), assisted
    ],
    specGroups: [size('5.057 mm', '1.680 mm', '2.460 kg'), charge('250 kW', '282 km'), warranty], closing: closing('Model X')
  },
  'cybertruck': {
    theme: 'light', exploreTitle: "Cybertruck'ı Keşfedin", tallHero: true,
    heroImages: [
      { src: img('cybertruck-mountain'), mobile: img('cybertruck-mountain-mobile'), focus: 'center 80%' },
      { src: img('cybertruck-forest'), mobile: img('cybertruck-forest-mobile'), focus: 'center 60%' },
      { src: '/images/scenes/cybertruck.webp', mobile: '/images/scenes/cybertruck-mobile.webp', focus: 'center top' }
    ],
    blocks: [
      { type: 'media', title: 'Çizilmeye Değil, Çalışmaya Yapıldı', text: 'Boyasız çelik gövde ve sert hatlar. Şantiyeye de girer, dağ yoluna da.', image: img('cybertruck-lake'), items: [
        { title: 'Kilitli Kasa', text: 'Motorlu örtü yükünüzü yağmurdan ve meraklı gözlerden korur.' },
        { title: 'Yükselen Şasi', text: 'Kayalık yolda birkaç santim daha isteyin, süspansiyon versin.' },
        { title: 'Taşınabilir Güç', text: 'Kasadaki prizler kampı aydınlatır, el aletlerini çalıştırır.' }
      ] },
      { type: 'split', title: 'Düz Çizginin Gücü', text: 'Eğri yok, süs yok. Her yüzey bir iş görür.', image: img('cybertruck-detail') },
      charging, connected('Cybertruck', { image: img('cybertruck-forest') }), safety('/images/scenes/cybertruck.webp', true), assisted
    ],
    specGroups: [size('5.683 mm', '1.791 mm', '2.995 kg'), charge('325 kW', '219 km'), warranty], closing: closing('Cybertruck')
  },
  'roadster': {
    theme: 'dark',
    heroImages: [{ src: '/images/scenes/roadster.webp', mobile: '/images/scenes/roadster-mobile.webp', focus: 'center top' }],
    blocks: [
      { type: 'stats', items: [{ value: '2,1', unit: 'sn', label: '0-100 km/s hedefi' }, { value: '400', unit: 'km/s', label: 'Azami hız hedefi' }, { value: '1.000', unit: 'km', label: 'Menzil hedefi' }] },
      { type: 'text', title: 'Hız, Elektrikle Yeniden Yazılıyor', text: 'Roadster dört koltuklu, tavanı çıkarılabilen bir spor otomobil konsepti. Gövdesi rüzgâr için çizildi, güç aktarımı anında yanıt vermek için kuruldu. Buradaki değerler hedef olarak yazılmış örnek verilerdir.' },
      { type: 'split', title: 'Üstü Açık, Yolu Açık', text: 'Cam tavanı çıkarın, bagaja yerleştirin ve gökyüzünü kabine alın.', image: product('roadster-model-arac-1-18-2') }
    ],
    specGroups: [warranty], closing: { title: 'İlk Haber Alan Siz Olun', text: 'Roadster için tasarımınızı oluşturun, koleksiyonuna göz atın.' }
  },
  'powerwall': {
    theme: 'dark', subtitle: 'Güneşi Biriktirin, Geceyi Aydınlatın', heroImages: [],
    blocks: [
      { type: 'stats', items: [{ value: '13,5', unit: 'kWh', label: 'Kullanılabilir Enerji' }, { value: '11,5', unit: 'kW', label: 'Sürekli Güç' }, { value: '10', unit: 'yıl', label: 'Garanti Süresi' }] },
      { type: 'tabs', title: 'Powerwall ile bir gün', items: [
        { title: '07.00 – Güneş Doğarken', text: 'Çatınızdaki paneller üretmeye başlar, sabah kahvesi güneşten gelir.', ...clip('powerwall-roof') },
        { title: '13.00 – Fazlası Depoya', text: 'Evin harcamadığı enerji boşa gitmez, bataryada akşamı bekler.', image: img('roof-aerial') },
        { title: '20.00 – Akşam Tarifesi', text: 'Elektriğin en pahalı olduğu saatlerde ev kendi enerjisini kullanır.', image: '/images/carousel-powerwall.webp' },
        { title: '02.00 – Beklenmedik Kesinti', text: 'Sokak kararsa da sizin ışıklarınız yanar. Geçişi fark etmezsiniz bile.', image: '/images/scenes/powerwall.webp' }
      ] },
      { type: 'banner', title: 'Eviniz Kendi Enerjisini Üretsin', text: 'Güneş panelleriyle birlikte çalışır, gündüzü geceye taşır.', image: img('house-palm'), align: 'top' },
      { type: 'accordion', title: 'Powerwall ne kazandırır?', items: [
        { title: 'Güneşin Tamamını Kullanın', text: 'Yerleşik invertör, panellerden gelen enerjiyi doğrudan eve ve bataryaya yönlendirir. Gün içinde artan üretim, akşam yemeğinizi pişirir.', image: img('roof-aerial') },
        { title: 'Pahalı Saatleri Atlatın', text: 'Tarifenizi bir kez girin. Batarya ucuz saatlerde dolar, pahalı saatlerde devreye girer.', image: product('ev-bataryasi-13-5-kwh-2') },
        { title: 'Kesintide Kaldığınız Yerden Devam', text: 'Buzdolabı soğutmayı, internet çalışmayı sürdürür. Fırtına bekleniyorsa batarya önceden dolar.', image: '/images/scenes/powerwall.webp' }
      ] },
      { type: 'app', title: 'Evinizin Enerjisi Cebinizde', text: 'Ne ürettiğinizi, ne harcadığınızı ve bataryanın durumunu anlık izleyin.', items: [
        { title: 'Anlık akış', text: 'Güneş, ev, batarya ve şebeke arasındaki enerjiyi tek bakışta görün.' },
        { title: 'Kendi kuralınız', text: 'Kesinti için ne kadar enerji ayrılacağını siz belirleyin.' },
        { title: 'Fırtına hazırlığı', text: 'Kötü hava yaklaşırken batarya kendini doldurur ve size haber verir.' }
      ] },
      { type: 'text', title: 'Az Yer Kaplar, Çok İş Görür', text: 'Batarya ve invertör tek gövdede buluşur. Duvara asılır ya da zemine oturur, içeride de dışarıda da sessizce çalışır. İhtiyacınız büyürse yeni üniteler ekleyebilirsiniz.' },
      { type: 'banner', title: 'Kar Yağar, Işıklar Yanar', text: 'Soğuk gecelerde de hazır bekleyen bir enerji kaynağı.', image: img('house-snow'), align: 'bottom' }
    ],
    specGroups: [
      { title: 'Öne Çıkanlar', specs: [{ name: 'Boyut (Y x G x D)', value: '1.105 x 609 x 193 mm' }, { name: 'Ağırlık', value: '130 kg' }, { name: 'Genişletme', value: 'Sonradan ünite eklenebilir' }, { name: 'Çalışma sıcaklığı', value: '-20 °C ile 50 °C' }] },
      { title: 'Kurulum', specs: [{ name: 'Yer', value: 'İç veya dış mekân' }, { name: 'Montaj ekibi', value: 'Yetkili elektrikçi' }, { name: 'Uygulama', value: 'iOS ve Android' }] }
    ],
    closing: { title: 'Evinize Güç Verin', text: 'Ev bataryasını sepete ekleyin, kurulum için sizi arayalım.' }
  },
  'megapack': {
    theme: 'light', brochure: true, tallHero: true, subtitle: 'Santral Ölçeğinde Enerji Depolama',
    actions: { primary: { label: 'Güncellemeleri Al', href: '#guncellemeler' }, secondary: { label: 'Ek Bilgi', href: '#sebeke' } },
    heroImages: [{ src: img('video-megapack-crew'), video: '/videos/megapack-crew.mp4', focus: '46% center' }],
    blocks: [
      { type: 'stats', items: [{ value: '>77', unit: 'GWh', label: 'Dünyada Devrede' }, { value: '99,3', unit: '%', label: 'Çalışır Durumda Kalma¹' }, { value: '', icon: 'globe', label: 'Sahada Kanıtlandı' }] },
      { type: 'media', id: 'sebeke', shape: 'strip', title: 'Temiz Enerjiyle Çalışan Sağlam Bir Şebeke', text: 'Güneş geceleri doğmaz, rüzgâr her saat esmez. Megapack bol olduğu saatte üretilen elektriği saklar, talep yükseldiğinde şebekeye geri verir. Böylece yedekte bekleyen fosil yakıtlı santrallere daha az iş düşer ve kesinti riski azalır.', image: img('megapack-desert'), alt: 'Çölde güneş panellerinin yanında sıralanmış batarya üniteleri' },
      { type: 'media', shape: 'strip', title: 'Endüstriyel Depolamanın Yeni Hâli', text: 'Batarya, güç elektroniği ve soğutma tek kasada birleşir. Birkaç üniteyle başlayan kurulum, aynı parçalarla dev bir santrale büyüyebilir.', image: img('megapack-close'), alt: 'Beyaz batarya ünitelerinin yakından görünümü', items: [
        { title: 'Kolay Kurulum', text: 'Üniteler fabrikadan bağlantıları yapılmış olarak çıkar. Sahada yerine konur, kablosu takılır ve çalışmaya hazır olur. Montaj ve devreye alma boyunca teknik ekip yanınızdadır.' },
        { title: 'Güvenli Çalışma', text: 'Hücre sıcaklığı ve gerilim her an izlenir. Bir modülde sorun çıkarsa sistem onu ayırır, kalanlar çalışmayı sürdürür. Tasarım, yangının yayılmasını önlemeye göre yapılmıştır.' },
        { title: 'Uzun Süreli Performans', text: '25 yıla varan garanti seçeneği, kapasitenin yıllar boyunca korunmasını güvenceye alır. Uzaktan izleme ve güncellemeler, sistemi ilk günkü gibi tutar.' }
      ] },
      { type: 'media', shape: 'half', title: 'Megablock: Hazır Birleşmiş Megapack', text: 'Megablock, birden çok Megapack ünitesini trafosu ve kumanda donanımıyla tek pakette toplar. Sahadaki bağlantı sayısı azalır, santral daha kısa sürede tamamlanır.', image: img('megapack-block'), alt: 'Çakıl zeminde yan yana duran batarya blokları', items: [
        { title: 'Zamanında Teslimat', text: 'Hücreler birden çok tedarikçiden gelir. Bir kaynaktaki gecikme projenizi durdurmaz.' },
        { title: 'Hızlı Bağlantı', text: '1 GWh büyüklüğündeki kurulum, 20 iş gününde devreye alınabilecek şekilde planlanır.' },
        { title: 'Yüksek Güç', text: 'Tek blok 9,4 MWh enerji saklar ve iki saat boyunca 4,7 MW verir.' },
        { title: 'Verimli Depolama', text: 'Saklanan enerjinin yaklaşık %91’i geri alınır. Sistem 25 yıllık kullanım için tasarlanır.' }
      ] },
      { type: 'media', shape: 'full', layout: 'rail', title: 'Her İhtiyaca Göre Güç', text: 'Kurulumun büyüklüğünü siz belirlersiniz. Aynı ünite, tek bir fabrikanın bahçesinde de bölgesel bir santralde de çalışır.', image: img('megapack-field'), alt: 'Dağların önünde geniş bir batarya santrali', items: [
        { title: 'Tek Başına Santral', text: 'Şebekenin frekansını ve gerilimini dengede tutar, en yoğun saatlerde devreye girer.' },
        { title: 'Yenilenebilir Yanında', text: 'Güneş ve rüzgâr santralinin fazla üretimini saklar, bulutlu ya da durgun saatlerde kullanır.' },
        { title: 'Veri Merkezi', text: 'Sunucuların ani güç değişimlerini karşılar, kesinti anında çalışmayı sürdürür.' },
        { title: 'Sanayi', text: 'Pahalı saatlerdeki tüketimi bataryaya kaydırır, üretim hattını kesintiden korur.' },
        { title: 'Mikro Şebeke', text: 'Ana hattın ulaşmadığı ada ve yerleşimlerde kendi başına çalışan bir ağ kurar.' }
      ] },
      { type: 'media', shape: 'half', title: 'Büyük Bataryaların Fabrikası', text: 'Megapack, yalnızca bu iş için kurulan Megafactory tesislerinde üretilir. Hatların yan yana çalışması, artan talebe yetişmeyi ve her üniteyi yola çıkmadan önce denemeyi sağlar.', ...clip('megapack-factory'), alt: 'Batarya modüllerini taşıyan robot kollar' },
      { type: 'media', shape: 'strip', layout: 'cards', title: 'Sisteminizi Tek Ekrandan Yönetin', text: 'İlk çizimden günlük işletmeye kadar her adımın bir yazılım karşılığı vardır. Ne zaman şarj olacağına, ne zaman satacağına veriye bakarak karar verirsiniz.', image: img('megapack-software'), alt: 'Enerji piyasası ve ünite izleme ekranları', items: [
        { title: 'Autobidder', text: 'Elektrik fiyatını izler, bataryadaki enerjiyi en kazançlı saatte piyasaya sunar.', link: { label: 'Ek Bilgi', href: '/contact' } },
        { title: 'Powerhub', text: 'Bütün ünitelerin durumunu tek panoda toplar, uyarıları gösterir ve uzaktan kumanda sağlar.', link: { label: 'Ek Bilgi', href: '/contact' } }
      ] },
      { type: 'media', shape: 'strip', title: 'Yakın Destek, Kesintisiz Çalışma', text: 'Bakımı bize bırakabilir ya da kendi ekibinizi yetiştirebilirsiniz. İki seçenekte de performans güvencesi sürer.', image: img('megapack-service'), alt: 'Batarya ve soğutma ünitelerinin yanında bir servis teknisyeni', items: [
        { title: 'Bakım Bizden', text: 'Planlı bakım ve arıza onarımı teknisyenlerimizin işidir. Çoğu sorun uzaktan görülür ve santral durmadan giderilir.' },
        { title: 'Sertifikalı Ekip', text: 'Kendi çalışanlarınız eğitimden geçip belge alır. Günlük bakımı onlar yapar, gerektiğinde uzmanlarımıza danışır.' }
      ] },
      { type: 'media', shape: 'strip', title: 'Daha Fazlasını Öğrenin', text: 'Megapack’in şebekelerde nasıl çalıştığına yakından bakın.', image: img('megapack-rows'), alt: 'Yukarıdan görülen batarya sıraları', items: [
        { title: 'Güvenlik', text: 'Tasarım, deneme ve denetim adımları.' },
        { title: 'Şebeke Kurma', text: 'Santral olmadan da ayakta duran bir ağ.' },
        { title: 'Veri Merkezleri', text: 'Yapay zekâ ve bulut için kesintisiz güç.' }
      ], actions: [{ label: 'Ek Bilgi', href: '/faq' }, { label: 'Güncellemeleri Al', href: '#guncellemeler' }] },
      { type: 'media', shape: 'full', title: 'Megapack’in Etkisi', text: 'Depolanan her birim temiz enerji, yakılmayan yakıt demektir. Megapack güneşi ve rüzgârı günün her saatinde kullanılabilir kılar, büyük ölçekli depolamayı daha çok kuruma ulaştırır.', image: img('megapack-meadow'), alt: 'Yeşil bir alanda güneş panelleri ve batarya üniteleri', actions: [{ label: 'Hakkımızda', href: '/about' }] },
      { type: 'updates', id: 'guncellemeler', title: 'Güncellemeleri Al' },
      { type: 'notes', items: ['Bakım sözleşmesi olan sistemlerin yıllık ortalaması.', 'Bu sayfadaki değerler tanıtım amaçlı örneklerdir; metinler bu ödev için yazılmıştır.'] }
    ],
    specGroups: [],
    closing: { title: 'Sürdürülebilir Şebekeyi Birlikte Kuralım', text: 'Projeniz için bizimle iletişime geçin.', image: img('megapack-build'), action: { label: 'Bize Ulaşın', href: '/contact' } }
  }
}
