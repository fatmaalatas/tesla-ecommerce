/**
 * Örnek katalog verisini üretir: src/data/*.json
 * Çalıştırma: npm run data (server-api içinde)
 * Bütün ürün adı, açıklama, fiyat ve yorumlar bu proje için yazılmış örnek veridir.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data')
mkdirSync(outDir, { recursive: true })

const slugify = text => text
  .toLocaleLowerCase('tr')
  .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u')
  .replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** Aynı girdi her zaman aynı sayıyı verir; veri dosyası her üretimde aynı kalır. */
const hash = (text) => {
  let h = 2166136261
  for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0), 16777619)
  return (h >>> 0) / 4294967296
}

// [id, ad, açıklama, ikon, öne çıkan]
const categoryRows = [
  ['charging', 'Şarj', 'Evde ve yolda şarj çözümleri.', 'charger', true],
  ['vega-accessories', 'Vega Aksesuarları', 'Vega için tam uyumlu iç ve dış aksesuarlar.', 'mat', false],
  ['lyra-accessories', 'Lyra Aksesuarları', 'Lyra için koruma, saklama ve konfor ürünleri.', 'sunshade', true],
  ['orion-accessories', 'Orion Aksesuarları', 'Orion için aile ve yolculuk aksesuarları.', 'organizer', false],
  ['nova-accessories', 'Nova Aksesuarları', 'Nova için paspas, bagaj ve taşıma ürünleri.', 'rack', true],
  ['titan-accessories', 'Titan Aksesuarları', 'Titan için kasa ve arazi ekipmanları.', 'tent', false],
  ['apparel', 'Giyim', 'Kadın, erkek ve çocuk giyim ürünleri.', 'hoodie', true],
  ['lifestyle', 'Yaşam Tarzı', 'Ev, ofis ve seyahat için tasarım ürünleri.', 'bottle', true],
  ['parts', 'Yedek Parça', 'Bakım ve değişim parçaları.', 'wheel', false],
  ['energy', 'Enerji', 'Ev tipi enerji depolama ve güneş ürünleri.', 'battery', true]
]

const collectionRows = [
  ['vega', 'Vega', 'Amiral gemisi sedan için seçilmiş ürünler.'],
  ['lyra', 'Lyra', 'Günlük sürüşü kolaylaştıran Lyra serisi.'],
  ['orion', 'Orion', 'Geniş aileler ve uzun yollar için Orion serisi.'],
  ['nova', 'Nova', 'Çok yönlü SUV için saklama ve koruma ürünleri.'],
  ['titan', 'Titan', 'Zorlu koşullar için dayanıklı ekipman.'],
  ['comet', 'Comet', 'Performans tutkunları için koleksiyon ürünleri.'],
  ['volta-energy', 'Volta Energy', 'Üret, depola, kullan: ev enerjisi serisi.'],
  ['volta-apparel', 'Volta Apparel', 'Sade çizgiler, rahat kesimler.']
]

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const KID_SIZES = ['2 Yaş', '4 Yaş', '6 Yaş', '8 Yaş']

// [ad, kategori, seri, görsel tipi, renkler, fiyat (TL), açıklama, seçenekler]
const rows = [
  ['Duvar Tipi Şarj Ünitesi', 'charging', 'volta-energy', 'charger', ['white', 'black'], 21900, 'Garajınız için 22 kW\'a kadar güç veren, telefondan yönetilebilen duvar tipi şarj ünitesi.', { 'Kablo Uzunluğu': ['2,6 m', '7,3 m'] }],
  ['Mobil Şarj Kiti', 'charging', 'volta-energy', 'cable', ['black'], 11900, 'Standart prizden şarj için taşınabilir kit; çantası ve priz başlığı kutudadır.'],
  ['Tip 2 Şarj Kablosu', 'charging', 'volta-energy', 'cable', ['graphite', 'red'], 8450, 'Halka açık AC istasyonları için üç fazlı, esnek Tip 2 kablo.', { 'Uzunluk': ['5 m', '7 m'] }],
  ['CCS Hızlı Şarj Adaptörü', 'charging', 'volta-energy', 'adapter', ['black'], 7900, 'Uyumlu araçlarda üçüncü parti DC istasyonlarını kullanmanızı sağlar.'],
  ['Schuko Priz Başlığı', 'charging', 'volta-energy', 'adapter', ['white'], 1690, 'Mobil şarj kiti için ev tipi priz başlığı.'],
  ['CEE Kırmızı 16A Başlık', 'charging', 'volta-energy', 'adapter', ['red'], 1890, 'Trifaze endüstriyel prizlerden 11 kW şarj için başlık.'],
  ['CEE Mavi 32A Başlık', 'charging', 'volta-energy', 'adapter', ['blue'], 1890, 'Kamp ve karavan prizleri için monofaze başlık.'],
  ['Şarj Kablosu Düzenleyici', 'charging', 'volta-energy', 'organizer', ['black', 'white'], 1450, 'Kabloyu duvarda toplu ve yerden yüksek tutan askı.'],
  ['Şarj Ünitesi Ayağı', 'charging', 'volta-energy', 'pedestal', ['graphite'], 14900, 'Duvar bulunmayan alanlar için paslanmaz çelik zemin ayağı.', { 'Tip': ['Tekli', 'Çiftli'] }],
  ['Mobil Kit Taşıma Çantası', 'charging', 'volta-energy', 'bag', ['black'], 1290, 'Kablo ve başlıklar için bölmeli, su itici çanta.'],

  ['Vega Her Mevsim Paspas Seti', 'vega-accessories', 'vega', 'mat', ['black'], 7900, 'Yüksek kenarlı, kolay yıkanan üç parçalı paspas seti.'],
  ['Vega Bagaj Havuzu', 'vega-accessories', 'vega', 'liner', ['black'], 5400, 'Bagaj tabanını sıvı ve çamurdan koruyan tek parça havuz.'],
  ['Vega Cam Tavan Güneşliği', 'vega-accessories', 'vega', 'sunshade', ['graphite'], 4600, 'Kabini serin tutan, dakikalar içinde takılan katlanır güneşlik.'],
  ['Vega Araç Örtüsü', 'vega-accessories', 'vega', 'cover', ['graphite', 'blue'], 13900, 'Nefes alan kumaşı sayesinde kapalı alanda boyayı korur.'],
  ['Vega Çamurluk Seti', 'vega-accessories', 'vega', 'flap', ['black'], 2350, 'Delme gerektirmeyen dört parçalı çamurluk seti.'],
  ['Vega Ön Bagaj Düzenleyici', 'vega-accessories', 'vega', 'organizer', ['black'], 3200, 'Ön bagaj için ayarlanabilir bölmeli düzenleyici.'],
  ['Vega Kapı Eşiği Koruması', 'vega-accessories', 'vega', 'sill', ['silver'], 2900, 'Eşikleri çizilmeye karşı koruyan fırçalanmış metal kaplama.'],
  ['Vega 21" Kış Jant Seti', 'vega-accessories', 'vega', 'wheel', ['graphite'], 139000, 'Kış lastikleriyle birlikte, basınç sensörlü dörtlü set.'],

  ['Lyra Her Mevsim Paspas Seti', 'lyra-accessories', 'lyra', 'mat', ['black'], 6900, 'Taban hatlarını birebir izleyen, kaymaz termoplastik paspas.'],
  ['Lyra Bagaj Havuzu', 'lyra-accessories', 'lyra', 'liner', ['black'], 4700, 'Alışveriş ve kamp malzemeleri için yüksek kenarlı havuz.'],
  ['Lyra Cam Tavan Güneşliği', 'lyra-accessories', 'lyra', 'sunshade', ['graphite'], 3900, 'Isıyı azaltan file yapılı güneşlik; taşıma kılıfıyla gelir.'],
  ['Lyra Çamurluk Seti', 'lyra-accessories', 'lyra', 'flap', ['black'], 1950, 'Taş sıçramalarına karşı dört parça koruma.'],
  ['Lyra Telefon Şarj Yüzeyi', 'lyra-accessories', 'lyra', 'phonepad', ['black'], 4200, 'İki telefonu aynı anda kablosuz şarj eden konsol yüzeyi.'],
  ['Lyra Konsol Düzenleyici', 'lyra-accessories', 'lyra', 'organizer', ['black', 'white'], 1250, 'Orta konsol için iki katlı, keçe kaplı bölme.'],
  ['Lyra Tavan Taşıyıcı', 'lyra-accessories', 'lyra', 'rack', ['black'], 17900, 'Bisiklet ve kayak aparatlarıyla uyumlu aerodinamik taşıyıcı.'],
  ['Lyra Karbon Spoiler', 'lyra-accessories', 'lyra', 'spoiler', ['black'], 26500, 'Gerçek karbon fiberden, fabrika hattına uyumlu spoiler.'],
  ['Lyra Araç Örtüsü', 'lyra-accessories', 'lyra', 'cover', ['graphite'], 12400, 'Şarj kapağı bölmeli, iç mekân için araç örtüsü.'],
  ['Lyra 19" Kış Jant Seti', 'lyra-accessories', 'lyra', 'wheel', ['silver'], 89000, 'Dengelenmiş ve takılmaya hazır dörtlü kış seti.'],
  ['Lyra Ekran Koruyucu', 'lyra-accessories', 'lyra', 'screen', ['black'], 1690, 'Parmak izini ve yansımayı azaltan temperli cam.'],

  ['Orion Her Mevsim Paspas Seti', 'orion-accessories', 'orion', 'mat', ['black'], 9400, 'Üç sıra koltuk için tam kapsama sağlayan paspas seti.', { 'Koltuk Düzeni': ['5 Koltuk', '6 Koltuk', '7 Koltuk'] }],
  ['Orion Evcil Hayvan Örtüsü', 'orion-accessories', 'orion', 'petliner', ['graphite'], 5900, 'Arka koltuğu tüy ve çizikten koruyan, yıkanabilir örtü.'],
  ['Orion Bagaj Havuzu', 'orion-accessories', 'orion', 'liner', ['black'], 5600, 'Üçüncü sıra katlıyken de kullanılabilen bagaj havuzu.'],
  ['Orion Cam Güneşliği', 'orion-accessories', 'orion', 'sunshade', ['graphite'], 4900, 'Panoramik ön cam için iki parçalı güneşlik.'],
  ['Orion Çeki Demiri Paketi', 'orion-accessories', 'orion', 'hitch', ['graphite'], 38900, 'Kablo demeti ve römork modu desteğiyle çeki paketi.'],
  ['Orion Bisiklet Taşıyıcı', 'orion-accessories', 'orion', 'rack', ['black'], 24900, 'Çeki demirine takılan, eğilebilen ikili bisiklet taşıyıcı.'],
  ['Orion Koltuk Arkası Koruma', 'orion-accessories', 'orion', 'organizer', ['black'], 1950, 'Tablet cepli, çocuk ayaklarına karşı koltuk koruması.'],
  ['Orion Çocuk Koltuğu Altlığı', 'orion-accessories', 'orion', 'petliner', ['black'], 1790, 'Döşemede iz kalmasını önleyen kaymaz altlık.'],

  ['Nova Her Mevsim Paspas Seti', 'nova-accessories', 'nova', 'mat', ['black'], 7200, 'Kar, çamur ve suya karşı yüksek kenarlı paspas seti.'],
  ['Nova Bagaj Havuzu', 'nova-accessories', 'nova', 'liner', ['black'], 4950, 'Alt bölmeye kolay erişim için katlanan bagaj havuzu.'],
  ['Nova Cam Tavan Güneşliği', 'nova-accessories', 'nova', 'sunshade', ['graphite'], 4200, 'Cam tavanın tamamını kaplayan ısı kesici güneşlik.'],
  ['Nova Tavan Taşıyıcı', 'nova-accessories', 'nova', 'rack', ['black'], 18900, 'Rüzgâr sesini azaltan profilli, kilitli taşıyıcı.'],
  ['Nova Bagaj Perdesi', 'nova-accessories', 'nova', 'cover', ['black'], 6400, 'Bagajdaki eşyayı gözden saklayan katlanır perde.'],
  ['Nova Evcil Hayvan Örtüsü', 'nova-accessories', 'nova', 'petliner', ['graphite'], 4900, 'Hamak tipi, su geçirmez arka koltuk örtüsü.'],
  ['Nova Çamurluk Seti', 'nova-accessories', 'nova', 'flap', ['black'], 2050, 'Kış yolları için geniş yüzeyli çamurluk seti.'],
  ['Nova Çeki Demiri', 'nova-accessories', 'nova', 'hitch', ['graphite'], 34900, 'Çıkarılabilir topuzlu, 1.600 kg kapasiteli çeki demiri.'],
  ['Nova Yan Bölme Kutusu', 'nova-accessories', 'nova', 'organizer', ['black'], 1650, 'Bagaj yan boşluklarını kapaklı kutuya çevirir.'],
  ['Nova 20" Jant Seti', 'nova-accessories', 'nova', 'wheel', ['graphite', 'silver'], 98000, 'Hafif alaşımlı, basınç sensörlü dörtlü jant seti.'],
  ['Nova Şişme Yatak', 'nova-accessories', 'nova', 'bed', ['graphite'], 8900, 'Arka koltuklar katlandığında düz uyku alanı sağlar.'],

  ['Titan Kasa Çadırı', 'titan-accessories', 'titan', 'tent', ['sand'], 62000, 'Kasaya bağlanan, iki kişilik dört mevsim çadır.'],
  ['Titan Tavan Barları', 'titan-accessories', 'titan', 'rack', ['black'], 21900, 'Kürek, kano ve çanta için yük barları.'],
  ['Titan Kasa Bölücü', 'titan-accessories', 'titan', 'organizer', ['graphite'], 11900, 'Yükün kaymasını önleyen L raylı bölücü.'],
  ['Titan Paspas Seti', 'titan-accessories', 'titan', 'mat', ['black'], 8900, 'Derin kanallı, hortumla yıkanabilen paspaslar.'],
  ['Titan Yedek Lastik Kiti', 'titan-accessories', 'titan', 'wheel', ['black'], 49900, '35 inç arazi lastiği, kriko ve bijon anahtarıyla birlikte.'],
  ['Titan Işık Barı', 'titan-accessories', 'titan', 'lightbar', ['white'], 32900, 'Tavan hattına oturan yüksek verimli LED bar.'],
  ['Titan Kasa Matı', 'titan-accessories', 'titan', 'liner', ['black'], 9800, 'Darbe emici kauçuktan kaymaz kasa matı.'],
  ['Titan Kamp Mutfağı', 'titan-accessories', 'titan', 'cooler', ['silver'], 74500, 'Kasadan çıkan tezgâh, ocak ve kesme tahtası modülü.'],
  ['Titan Model Araç 1:18', 'titan-accessories', 'titan', 'toycar', ['silver'], 9900, 'Açılan kapakları olan koleksiyonluk metal model.'],

  ['Klasik Kapüşonlu', 'apparel', 'volta-apparel', 'hoodie', ['black', 'graphite', 'white'], 3450, 'Kalın pamuklu kumaş, kanguru cep ve rahat kalıp.', { Beden: SIZES }],
  ['Fermuarlı Sweatshirt', 'apparel', 'volta-apparel', 'hoodie', ['graphite', 'blue'], 3790, 'Çift yönlü fermuarlı, içi şardonlu sweatshirt.', { Beden: SIZES }],
  ['Minimal Tişört', 'apparel', 'volta-apparel', 'tshirt', ['black', 'white', 'red'], 1190, 'Yumuşak penye kumaştan, göğüs baskılı tişört.', { Beden: SIZES }],
  ['Kadın Relax Tişört', 'apparel', 'volta-apparel', 'tshirt', ['white', 'sand'], 1190, 'Düşük omuzlu, organik pamuklu kadın tişörtü.', { Beden: SIZES }],
  ['Dağ Baskılı Tişört', 'apparel', 'titan', 'tshirt', ['graphite'], 1290, 'Dağ silueti çizimli, yıkanmış görünümlü tişört.', { Beden: SIZES }],
  ['Uzun Kollu Teknik Üst', 'apparel', 'volta-apparel', 'longsleeve', ['black', 'blue'], 1890, 'Nem uzaklaştıran, dikişsiz omuzlu teknik üst.', { Beden: SIZES }],
  ['Kapitone Ceket', 'apparel', 'volta-apparel', 'jacket', ['black', 'sand'], 7900, 'Hafif dolgulu, rüzgâr kesen gündelik ceket.', { Beden: SIZES }],
  ['Pist Ceketi', 'apparel', 'comet', 'jacket', ['red', 'black'], 8900, 'Comet esintili, dik yakalı yarış ceketi.', { Beden: SIZES }],
  ['Çocuk Kapüşonlu', 'apparel', 'volta-apparel', 'hoodie', ['red', 'blue'], 1990, 'Esnek ribanalı, yumuşak iç yüzeyli çocuk sweatshirtü.', { Yaş: KID_SIZES }],
  ['Çocuk Roket Tişörtü', 'apparel', 'comet', 'tshirt', ['blue'], 790, 'Karanlıkta parlayan baskılı çocuk tişörtü.', { Yaş: KID_SIZES }],
  ['Örme Bere', 'apparel', 'volta-apparel', 'beanie', ['black', 'graphite', 'red'], 890, 'Çift katlı, kaşındırmayan örme bere.'],
  ['Kavisli Şapka', 'apparel', 'volta-apparel', 'cap', ['black', 'white'], 990, 'Ayarlanabilir arka bantlı, işlemeli şapka.'],
  ['Günlük Çorap 3\'lü', 'apparel', 'volta-apparel', 'socks', ['black', 'white'], 590, 'Topuk ve burnu güçlendirilmiş üç çift çorap.', { Numara: ['36-40', '41-45'] }],

  ['Çelik Termos 750 ml', 'lifestyle', 'titan', 'bottle', ['silver', 'black'], 1690, 'Çift cidarlı, 12 saat sıcak tutan çelik termos.'],
  ['Seyahat Kupası', 'lifestyle', 'volta-apparel', 'mug', ['black', 'white', 'red'], 1190, 'Sızdırmaz kapaklı, araç bardaklığına uyan kupa.'],
  ['Seramik Kahve Kupası', 'lifestyle', 'vega', 'mug', ['graphite'], 690, 'Mat sırlı, 350 ml seramik kupa.'],
  ['Masaüstü Şarj İstasyonu', 'lifestyle', 'volta-energy', 'desktopcharger', ['white', 'red'], 1890, 'Telefon kablonuzu saklayan minyatür istasyon.'],
  ['Kablosuz Powerbank 10.000 mAh', 'lifestyle', 'volta-energy', 'powerbank', ['white', 'black'], 2790, 'Manyetik tutuşlu, hızlı şarj destekli powerbank.'],
  ['Comet Model Araç 1:18', 'lifestyle', 'comet', 'toycar', ['red'], 8900, 'Elde boyanmış, döner tekerli koleksiyon modeli.'],
  ['Vega Çocuk Arabası', 'lifestyle', 'vega', 'toycar', ['blue', 'white'], 24900, 'Işıkları ve kornası çalışan akülü çocuk arabası.'],
  ['Lyra Model Araç 1:43', 'lifestyle', 'lyra', 'toycar', ['white', 'graphite'], 1990, 'Vitrin kutulu küçük ölçek model.'],
  ['Hafta Sonu Çantası', 'lifestyle', 'orion', 'bag', ['black', 'sand'], 5900, 'Bagaj ölçülerine göre tasarlanmış 40 litrelik çanta.'],
  ['Sırt Çantası 22 L', 'lifestyle', 'nova', 'backpack', ['black', 'graphite'], 4900, 'Dizüstü bölmeli, su itici günlük sırt çantası.'],
  ['Cam Karaf', 'lifestyle', 'volta-energy', 'decanter', ['glass'], 4250, 'İnce boyunlu, el üfleme cam karaf.'],
  ['Anahtar Kart Bilekliği', 'lifestyle', 'lyra', 'band', ['black', 'red'], 890, 'Spor yaparken aracı açan silikon bileklik.'],
  ['Tasarım Şemsiye', 'lifestyle', 'vega', 'umbrella', ['black'], 1590, 'Ters kapanan, rüzgâra dayanıklı şemsiye.'],
  ['Comet Anahtarlık', 'lifestyle', 'comet', 'keychain', ['red', 'silver'], 650, 'Araç siluetinde döküm metal anahtarlık.'],
  ['Comet Poster', 'lifestyle', 'comet', 'poster', ['red'], 750, 'Mat kâğıda baskı, 50 x 70 cm teknik çizim poster.'],

  ['Kabin Hava Filtresi', 'parts', 'lyra', 'filter', ['white'], 1750, 'Polen ve kokuyu azaltan aktif karbonlu ikili filtre.'],
  ['HEPA Filtre', 'parts', 'nova', 'filter', ['white'], 3900, 'Geniş yüzeyli, yüksek verimli kabin filtresi.'],
  ['Silecek Takımı', 'parts', 'nova', 'wiper', ['black'], 1690, 'Kauçuk karışımı yenilenmiş çift silecek.'],
  ['Arka Silecek', 'parts', 'orion', 'wiper', ['black'], 790, 'Kolay takılan arka cam sileceği.'],
  ['Aero Jant Kapağı 4\'lü', 'parts', 'lyra', 'wheel', ['black'], 5200, 'Sürtünmeyi azaltan 18 inç jant kapağı seti.'],
  ['Bijon Kapağı Seti', 'parts', 'vega', 'lugnut', ['silver', 'black'], 990, 'Orta kapak ve sökme aparatıyla bijon kapakları.'],
  ['Boya Rötuş Kalemi', 'parts', 'lyra', 'paint', ['red', 'white', 'blue'], 1290, 'Küçük çizikler için astar ve vernikli rötuş seti.'],
  ['Lastik Tamir Kiti', 'parts', 'nova', 'toolkit', ['black'], 3450, 'Kompresör ve dolgu sıvısıyla acil durum kiti.'],
  ['12V Akü', 'parts', 'vega', 'battery12', ['black'], 7900, 'Destek sistemi için bakım gerektirmeyen akü.'],
  ['Anahtar Kart 2\'li', 'parts', 'lyra', 'keycard', ['black'], 1650, 'Araca tanıtılabilen iki yedek anahtar kart.'],
  ['Uzaktan Kumanda Anahtar', 'parts', 'orion', 'keyfob', ['black', 'white'], 6900, 'Kapı ve bagaj kontrolü için kumanda.'],

  ['Ev Bataryası 13,5 kWh', 'energy', 'volta-energy', 'battery', ['white'], 389000, 'Elektrik kesintisinde evinizi besleyen duvar tipi batarya.', { Montaj: ['Duvar', 'Zemin'] }],
  ['Batarya Genişletme Modülü', 'energy', 'volta-energy', 'battery', ['graphite'], 249000, 'Mevcut ev bataryasına kapasite ekleyen modül.'],
  ['Enerji Yönetim Paneli', 'energy', 'volta-energy', 'gateway', ['white'], 58900, 'Şebeke, güneş ve batarya akışını yöneten panel.'],
  ['Güneş Paneli 420 W', 'energy', 'volta-energy', 'solar', ['black'], 9800, 'Çerçevesiz görünümlü, yarım hücreli güneş paneli.'],
  ['Güneş Çatı Karosu', 'energy', 'volta-energy', 'solar', ['graphite'], 4200, 'Kiremit görünümlü, temperli cam güneş karosu.'],
  ['Hibrit İnverter 10 kW', 'energy', 'volta-energy', 'gateway', ['graphite'], 84500, 'Dört girişli, sessiz çalışan hibrit inverter.', { Güç: ['5 kW', '10 kW'] }],
  ['Taşınabilir Güneş Paneli', 'energy', 'volta-energy', 'solar', ['blue'], 16900, 'Katlanabilir, kamp için 200 W güneş paneli.'],
  ['Taşınabilir Güç İstasyonu', 'energy', 'volta-energy', 'powerbank', ['graphite'], 42900, '2 kWh kapasiteli, tekerlekli güç kaynağı.']
]

const COLOR_NAMES = {
  black: 'Siyah', white: 'Beyaz', graphite: 'Grafit', silver: 'Gümüş', red: 'Kırmızı',
  blue: 'Mavi', sand: 'Kum', glass: 'Şeffaf'
}
const WARRANTY = { charging: '4 yıl', energy: '10 yıl', parts: '2 yıl', apparel: '30 gün değişim', lifestyle: '2 yıl' }
const MATERIAL = { apparel: '%100 pamuk karışımı', energy: 'Alüminyum gövde', charging: 'UV dayanımlı polimer', lifestyle: 'Karışık malzeme', parts: 'OEM eşdeğeri' }

const products = rows.map(([title, categoryId, collectionId, art, colors, price, description, extra], index) => {
  const slug = slugify(title)
  const r = hash(slug)
  const stockCount = r < 0.08 ? 0 : Math.round(3 + hash(slug + 's') * 140)
  const discounted = hash(slug + 'd') < 0.2
  const day = Math.floor(hash(slug + 't') * 700)
  const createdAt = new Date(Date.UTC(2025, 0, 1 + day, 9)).toISOString()
  const options = []
  if (colors.length > 1) options.push({ name: 'Renk', values: colors.map(c => COLOR_NAMES[c]) })
  for (const [name, values] of Object.entries(extra ?? {})) options.push({ name, values })
  return {
    id: `p${String(index + 1).padStart(3, '0')}`,
    title,
    slug,
    description,
    price,
    ...(discounted ? { originalPrice: Math.round((price * (1.12 + hash(slug + 'o') * 0.2)) / 10) * 10 } : {}),
    currency: 'TRY',
    images: [
      ...colors.map(c => `/images/products/${art}-${c}.svg`),
      `/images/products/${art}-${colors[0]}-dark.svg`,
      `/images/products/${art}-${colors[0]}-detail.svg`
    ],
    categoryId,
    collectionId,
    inStock: stockCount > 0,
    stockCount,
    specs: [
      { name: 'Malzeme', value: MATERIAL[categoryId] ?? 'Termoplastik ve çelik' },
      { name: 'Garanti', value: WARRANTY[categoryId] ?? '2 yıl' },
      { name: 'Ürün kodu', value: `TK-${1000 + index * 7}` }
    ],
    ...(options.length ? { options } : {}),
    rating: 0,
    reviewCount: 0,
    tags: [categoryId, collectionId, art, ...(discounted ? ['indirim'] : [])],
    isNew: day > 600,
    isFeatured: hash(slug + 'f') < 0.16,
    createdAt
  }
})

const NAMES = ['Deniz A.', 'Ekin T.', 'Umut K.', 'Derya S.', 'Yağmur B.', 'Toprak Ç.', 'Evren Ö.', 'Güneş D.', 'Çınar M.', 'Bilge R.']
const REVIEWS = [
  [5, 'Beklediğimden iyi', 'Malzeme kalitesi çok iyi, kurulumu da kolaydı.'],
  [5, 'Tam uyumlu', 'Ölçüler birebir oturdu, tavsiye ederim.'],
  [4, 'Memnunum', 'Ürün güzel, yalnızca kargo bir gün gecikti.'],
  [4, 'Kaliteli', 'Bir aydır kullanıyorum, sorun yaşamadım.'],
  [3, 'İdare eder', 'İşini görüyor ama fiyatı biraz yüksek geldi.'],
  [5, 'Çok şık', 'Sade tasarımı ve dokusu fotoğraftakinden güzel.'],
  [2, 'Beklentimin altında', 'Paketleme özensizdi, ürün ise fena değil.']
]
const reviews = []
for (const product of products) {
  const count = 1 + Math.floor(hash(product.slug + 'rc') * 5)
  for (let i = 0; i < count; i++) {
    const [rating, title, comment] = REVIEWS[Math.floor(hash(`${product.slug}r${i}`) * REVIEWS.length)]
    const who = Math.floor(hash(`${product.slug}n${i}`) * NAMES.length)
    reviews.push({
      id: `r-${product.id}-${i + 1}`,
      productId: product.id,
      userId: `sample-${who + 1}`,
      userName: NAMES[who],
      rating,
      title,
      comment,
      verifiedPurchase: hash(`${product.slug}v${i}`) < 0.7,
      createdAt: new Date(Date.UTC(2026, 0, 1 + Math.floor(hash(`${product.slug}c${i}`) * 340), 12)).toISOString()
    })
  }
  const own = reviews.filter(r => r.productId === product.id)
  product.reviewCount = own.length
  product.rating = Math.round((own.reduce((s, r) => s + r.rating, 0) / own.length) * 10) / 10
}

const categories = categoryRows.map(([id, name, description, art, featured]) => ({
  id, name, slug: id, description,
  image: `/images/categories/${id}.svg`,
  icon: art,
  productCount: products.filter(p => p.categoryId === id).length,
  featured
}))
const collections = collectionRows.map(([id, name, description]) => ({
  id, name, slug: id, description,
  bannerImage: `/images/collections/${id}.svg`,
  productCount: products.filter(p => p.collectionId === id).length,
  featured: ['lyra', 'nova', 'titan', 'volta-energy'].includes(id)
}))

const campaigns = [
  { id: 'kis-hazirligi', title: 'Kış Hazırlığı', slug: 'kis-hazirligi', description: 'Nova aksesuarlarında sepette %15 indirim.', discountType: 'percentage', discountValue: 15, code: 'KIS15', categoryId: 'nova-accessories', startDate: '2026-11-15T00:00:00Z', endDate: '2027-12-31T23:59:59Z', bannerImage: '/images/campaigns/kis-hazirligi.svg' },
  { id: 'gardirop', title: 'Gardırop Yenileme', slug: 'gardirop', description: 'Giyim ürünlerinde sepette %20 indirim.', discountType: 'percentage', discountValue: 20, code: 'GIYIM20', categoryId: 'apparel', startDate: '2026-12-01T00:00:00Z', endDate: '2027-12-31T23:59:59Z', bannerImage: '/images/campaigns/gardirop.svg' },
  { id: 'evde-sarj', title: 'Evde Şarj Günleri', slug: 'evde-sarj', description: 'Şarj ürünlerinde 15.000 TL üzeri alışverişe 1.500 TL indirim.', discountType: 'fixed', discountValue: 1500, code: 'SARJ1500', minSpend: 15000, categoryId: 'charging', startDate: '2026-12-01T00:00:00Z', endDate: '2027-12-31T23:59:59Z', bannerImage: '/images/campaigns/evde-sarj.svg' },
  { id: 'hosgeldin', title: 'Hoş Geldin İndirimi', slug: 'hosgeldin', description: '2.000 TL üzeri ilk siparişinizde 250 TL indirim.', discountType: 'fixed', discountValue: 250, code: 'MERHABA250', minSpend: 2000, startDate: '2026-01-01T00:00:00Z', endDate: '2027-12-31T23:59:59Z', bannerImage: '/images/campaigns/hosgeldin.svg' },
  { id: 'yaz-2026', title: 'Yaz Yolculuğu', slug: 'yaz-2026', description: 'Yaşam tarzı ürünlerinde %10 indirim. Bu kampanya sona erdi.', discountType: 'percentage', discountValue: 10, code: 'YAZ10', categoryId: 'lifestyle', startDate: '2026-06-01T00:00:00Z', endDate: '2026-08-31T23:59:59Z', bannerImage: '/images/campaigns/yaz-2026.svg' }
]

const banners = [
  { id: 'shop-hero', title: 'Yolculuğa hazır', subtitle: 'Aracınıza tam uyumlu aksesuarlar.', ctaText: 'Aksesuarları Gör', ctaLink: '/category/nova-accessories', imageUrl: '/images/campaigns/kis-hazirligi.svg', position: 'hero', order: 1, isActive: true },
  { id: 'shop-promo-sarj', title: 'Evde Şarj', subtitle: 'Güne dolu bataryayla başlayın.', ctaText: 'Şarj Ürünleri', ctaLink: '/category/charging', imageUrl: '/images/campaigns/evde-sarj.svg', position: 'promo', order: 1, isActive: true },
  { id: 'shop-promo-giyim', title: 'Yeni Sezon Giyim', subtitle: 'Sade çizgiler, rahat kalıplar.', ctaText: 'Giyimi Keşfet', ctaLink: '/category/apparel', imageUrl: '/images/campaigns/gardirop.svg', position: 'promo', order: 2, isActive: true }
]

const spec = (name, value) => ({ name, value })
const vehicles = [
  { id: 'nova', name: 'Nova', kind: 'vehicle', body: 'suv', tagline: 'Herkes için yer, her yol için güç', description: 'Beş yetişkine rahat alan, geniş bagaj ve günlük kullanıma uygun menzil sunan orta boy SUV.', basePrice: 2390000, colors: ['white', 'black', 'blue', 'red', 'graphite'], specs: [spec('Menzil', '565 km'), spec('0-100 km/s', '5,0 sn'), spec('Azami hız', '217 km/s'), spec('Koltuk', '5'), spec('Bagaj', '2.100 L')] },
  { id: 'lyra', name: 'Lyra', kind: 'vehicle', body: 'sedan', tagline: 'Sade, sessiz ve çevik', description: 'Düşük sürtünmeli gövdesi ve sade kabiniyle verimliliği öne çıkaran sedan.', basePrice: 2190000, colors: ['white', 'black', 'blue', 'red', 'graphite'], specs: [spec('Menzil', '629 km'), spec('0-100 km/s', '4,4 sn'), spec('Azami hız', '201 km/s'), spec('Koltuk', '5'), spec('Bagaj', '682 L')] },
  { id: 'vega', name: 'Vega', kind: 'vehicle', body: 'sedan', tagline: 'Uzun yolun amiral gemisi', description: 'Uzun menzil, yüksek performans ve ferah bir kabini birleştiren büyük sedan.', basePrice: 5490000, colors: ['white', 'black', 'red', 'silver'], specs: [spec('Menzil', '634 km'), spec('0-100 km/s', '3,2 sn'), spec('Azami hız', '250 km/s'), spec('Koltuk', '5'), spec('Bagaj', '793 L')] },
  { id: 'orion', name: 'Orion', kind: 'vehicle', body: 'suv', tagline: 'Ailenin tamamı için', description: 'Yedi kişiye kadar koltuk düzeni ve yüksek çekme kapasitesi sunan büyük SUV.', basePrice: 5990000, colors: ['white', 'black', 'blue', 'silver'], specs: [spec('Menzil', '576 km'), spec('0-100 km/s', '3,9 sn'), spec('Azami hız', '250 km/s'), spec('Koltuk', '7'), spec('Bagaj', '2.614 L')] },
  { id: 'titan', name: 'Titan', kind: 'vehicle', body: 'truck', tagline: 'Yük taşır, yol seçmez', description: 'Geniş kasası ve yüksek şasisiyle iş ve macera için tasarlanmış pikap.', basePrice: 6490000, colors: ['silver', 'black'], specs: [spec('Menzil', '547 km'), spec('0-100 km/s', '4,3 sn'), spec('Azami hız', '180 km/s'), spec('Koltuk', '5'), spec('Çekme', '4.990 kg')] },
  { id: 'comet', name: 'Comet', kind: 'vehicle', body: 'comet', tagline: 'Hız için çizildi', description: 'Çıkarılabilir cam tavanlı, dört koltuklu elektrikli spor otomobil konsepti.', basePrice: 9900000, colors: ['red', 'white', 'black'], specs: [spec('Menzil', '1.000 km (hedef)'), spec('0-100 km/s', '2,1 sn (hedef)'), spec('Azami hız', '400 km/s (hedef)'), spec('Koltuk', '4')] },
  { id: 'evpil', name: 'EvPil', kind: 'energy', body: 'battery', tagline: 'Kesintide bile ışıklar açık', description: 'Güneşten veya şebekeden gelen enerjiyi depolayan, kesintide otomatik devreye giren ev bataryası.', basePrice: 389000, colors: ['white'], specs: [spec('Kapasite', '13,5 kWh'), spec('Sürekli güç', '11,5 kW'), spec('Garanti', '10 yıl'), spec('Montaj', 'Duvar / zemin')] },
  { id: 'megapil', name: 'MegaPil', kind: 'energy', body: 'battery', tagline: 'Şebeke ölçeğinde depolama', description: 'Santral ve işletmeler için konteyner tipi enerji depolama çözümü.', basePrice: 0, colors: ['white'], specs: [spec('Kapasite', '3,9 MWh'), spec('Güç', '1,9 MW'), spec('Kurulum', 'Hazır modül'), spec('Kullanım', 'Ticari')] }
].map(v => ({ ...v, slug: v.id, image: `/images/vehicles/${v.id}.svg`, sceneImage: `/images/scenes/${v.id}.svg` }))

const locations = [
  { id: 'levent', name: 'Volta Levent', city: 'İstanbul', district: 'Beşiktaş', type: 'store', address: 'Levent, Beşiktaş/İstanbul', hours: 'Her gün 10:00 - 22:00' },
  { id: 'maslak', name: 'Volta Maslak', city: 'İstanbul', district: 'Sarıyer', type: 'store', address: 'Maslak, Sarıyer/İstanbul', hours: 'Her gün 10:00 - 22:00' },
  { id: 'kadikoy', name: 'Volta Kadıköy', city: 'İstanbul', district: 'Kadıköy', type: 'store', address: 'Kozyatağı, Kadıköy/İstanbul', hours: 'Her gün 10:00 - 22:00' },
  { id: 'tuzla', name: 'Volta Tuzla Servis', city: 'İstanbul', district: 'Tuzla', type: 'service', address: 'Orhanlı, Tuzla/İstanbul', hours: 'Pzt - Cum 09:00 - 18:00' },
  { id: 'ankara', name: 'Ankara Servis', city: 'Ankara', district: 'Çankaya', type: 'service', address: 'Çankaya/Ankara', hours: 'Pzt - Cum 09:00 - 18:00' },
  { id: 'ankara-hizli', name: 'Ankara Hızlı Şarj', city: 'Ankara', district: 'Gölbaşı', type: 'charger', address: 'Gölbaşı/Ankara', hours: '7/24 açık' },
  { id: 'bolu-hizli', name: 'Bolu Hızlı Şarj', city: 'Bolu', district: 'Merkez', type: 'charger', address: 'Merkez/Bolu', hours: '7/24 açık' },
  { id: 'izmir', name: 'İzmir Mağaza', city: 'İzmir', district: 'Bayraklı', type: 'store', address: 'Bayraklı/İzmir', hours: 'Her gün 10:00 - 22:00' },
  { id: 'izmir-hizli', name: 'İzmir Hızlı Şarj', city: 'İzmir', district: 'Bornova', type: 'charger', address: 'Bornova/İzmir', hours: '7/24 açık' }
]

const files = { products, categories, collections, reviews, campaigns, banners, vehicles, locations }
for (const [name, data] of Object.entries(files)) {
  writeFileSync(join(outDir, `${name}.json`), JSON.stringify(data, null, 2) + '\n')
  console.log(`${name}.json: ${data.length} kayıt`)
}
if (new Set(products.map(p => p.slug)).size !== products.length) throw new Error('Tekrarlanan ürün slug değeri var')
