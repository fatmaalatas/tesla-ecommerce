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
  ['model-s-accessories', 'Model S Aksesuarları', 'Model S için tam uyumlu iç ve dış aksesuarlar.', 'mat', false],
  ['model-3-accessories', 'Model 3 Aksesuarları', 'Model 3 için koruma, saklama ve konfor ürünleri.', 'sunshade', true],
  ['model-x-accessories', 'Model X Aksesuarları', 'Model X için aile ve yolculuk aksesuarları.', 'organizer', false],
  ['model-y-accessories', 'Model Y Aksesuarları', 'Model Y için paspas, bagaj ve taşıma ürünleri.', 'rack', true],
  ['cybertruck-accessories', 'Cybertruck Aksesuarları', 'Cybertruck için kasa ve arazi ekipmanları.', 'tent', false],
  ['apparel', 'Giyim', 'Kadın, erkek ve çocuk giyim ürünleri.', 'hoodie', true],
  ['lifestyle', 'Yaşam Tarzı', 'Ev, ofis ve seyahat için tasarım ürünleri.', 'bottle', true],
  ['parts', 'Yedek Parça', 'Bakım ve değişim parçaları.', 'wheel', false],
  ['energy', 'Enerji', 'Ev tipi enerji depolama ve güneş ürünleri.', 'battery', true]
]

const collectionRows = [
  ['model-s', 'Model S', 'Amiral gemisi sedan için seçilmiş ürünler.'],
  ['model-3', 'Model 3', 'Günlük sürüşü kolaylaştıran Model 3 serisi.'],
  ['model-x', 'Model X', 'Geniş aileler ve uzun yollar için Model X serisi.'],
  ['model-y', 'Model Y', 'Çok yönlü SUV için saklama ve koruma ürünleri.'],
  ['cybertruck', 'Cybertruck', 'Zorlu koşullar için dayanıklı ekipman.'],
  ['roadster', 'Roadster', 'Performans tutkunları için koleksiyon ürünleri.'],
  ['tesla-energy', 'Tesla Energy', 'Üret, depola, kullan: ev enerjisi serisi.'],
  ['tesla-apparel', 'Tesla Apparel', 'Sade çizgiler, rahat kesimler.']
]

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const KID_SIZES = ['2 Yaş', '4 Yaş', '6 Yaş', '8 Yaş']

// [ad, kategori, seri, görsel tipi, renkler, fiyat (TL), açıklama, seçenekler]
const rows = [
  ['Duvar Tipi Şarj Ünitesi', 'charging', 'tesla-energy', 'charger', ['white', 'black'], 21900, 'Garajınız için 22 kW\'a kadar güç veren, telefondan yönetilebilen duvar tipi şarj ünitesi.', { 'Kablo Uzunluğu': ['2,6 m', '7,3 m'] }],
  ['Mobil Şarj Kiti', 'charging', 'tesla-energy', 'cable', ['black'], 11900, 'Standart prizden şarj için taşınabilir kit; çantası ve priz başlığı kutudadır.'],
  ['Tip 2 Şarj Kablosu', 'charging', 'tesla-energy', 'cable', ['graphite', 'red'], 8450, 'Halka açık AC istasyonları için üç fazlı, esnek Tip 2 kablo.', { 'Uzunluk': ['5 m', '7 m'] }],
  ['CCS Hızlı Şarj Adaptörü', 'charging', 'tesla-energy', 'adapter', ['black'], 7900, 'Uyumlu araçlarda üçüncü parti DC istasyonlarını kullanmanızı sağlar.'],
  ['Schuko Priz Başlığı', 'charging', 'tesla-energy', 'adapter', ['white'], 1690, 'Mobil şarj kiti için ev tipi priz başlığı.'],
  ['CEE Kırmızı 16A Başlık', 'charging', 'tesla-energy', 'adapter', ['red'], 1890, 'Trifaze endüstriyel prizlerden 11 kW şarj için başlık.'],
  ['CEE Mavi 32A Başlık', 'charging', 'tesla-energy', 'adapter', ['blue'], 1890, 'Kamp ve karavan prizleri için monofaze başlık.'],
  ['Şarj Kablosu Düzenleyici', 'charging', 'tesla-energy', 'organizer', ['black', 'white'], 1450, 'Kabloyu duvarda toplu ve yerden yüksek tutan askı.'],
  ['Şarj Ünitesi Ayağı', 'charging', 'tesla-energy', 'pedestal', ['graphite'], 14900, 'Duvar bulunmayan alanlar için paslanmaz çelik zemin ayağı.', { 'Tip': ['Tekli', 'Çiftli'] }],
  ['Mobil Kit Taşıma Çantası', 'charging', 'tesla-energy', 'bag', ['black'], 1290, 'Kablo ve başlıklar için bölmeli, su itici çanta.'],

  ['Model S Her Mevsim Paspas Seti', 'model-s-accessories', 'model-s', 'mat', ['black'], 7900, 'Yüksek kenarlı, kolay yıkanan üç parçalı paspas seti.'],
  ['Model S Bagaj Havuzu', 'model-s-accessories', 'model-s', 'liner', ['black'], 5400, 'Bagaj tabanını sıvı ve çamurdan koruyan tek parça havuz.'],
  ['Model S Cam Tavan Güneşliği', 'model-s-accessories', 'model-s', 'sunshade', ['graphite'], 4600, 'Kabini serin tutan, dakikalar içinde takılan katlanır güneşlik.'],
  ['Model S Araç Örtüsü', 'model-s-accessories', 'model-s', 'cover', ['graphite', 'blue'], 13900, 'Nefes alan kumaşı sayesinde kapalı alanda boyayı korur.'],
  ['Model S Çamurluk Seti', 'model-s-accessories', 'model-s', 'flap', ['black'], 2350, 'Delme gerektirmeyen dört parçalı çamurluk seti.'],
  ['Model S Ön Bagaj Düzenleyici', 'model-s-accessories', 'model-s', 'organizer', ['black'], 3200, 'Ön bagaj için ayarlanabilir bölmeli düzenleyici.'],
  ['Model S Kapı Eşiği Koruması', 'model-s-accessories', 'model-s', 'sill', ['silver'], 2900, 'Eşikleri çizilmeye karşı koruyan fırçalanmış metal kaplama.'],
  ['Model S 21" Kış Jant Seti', 'model-s-accessories', 'model-s', 'wheel', ['graphite'], 139000, 'Kış lastikleriyle birlikte, basınç sensörlü dörtlü set.'],

  ['Model 3 Her Mevsim Paspas Seti', 'model-3-accessories', 'model-3', 'mat', ['black'], 6900, 'Taban hatlarını birebir izleyen, kaymaz termoplastik paspas.'],
  ['Model 3 Bagaj Havuzu', 'model-3-accessories', 'model-3', 'liner', ['black'], 4700, 'Alışveriş ve kamp malzemeleri için yüksek kenarlı havuz.'],
  ['Model 3 Cam Tavan Güneşliği', 'model-3-accessories', 'model-3', 'sunshade', ['graphite'], 3900, 'Isıyı azaltan file yapılı güneşlik; taşıma kılıfıyla gelir.'],
  ['Model 3 Çamurluk Seti', 'model-3-accessories', 'model-3', 'flap', ['black'], 1950, 'Taş sıçramalarına karşı dört parça koruma.'],
  ['Model 3 Telefon Şarj Yüzeyi', 'model-3-accessories', 'model-3', 'phonepad', ['black'], 4200, 'İki telefonu aynı anda kablosuz şarj eden konsol yüzeyi.'],
  ['Model 3 Konsol Düzenleyici', 'model-3-accessories', 'model-3', 'organizer', ['black', 'white'], 1250, 'Orta konsol için iki katlı, keçe kaplı bölme.'],
  ['Model 3 Tavan Taşıyıcı', 'model-3-accessories', 'model-3', 'rack', ['black'], 17900, 'Bisiklet ve kayak aparatlarıyla uyumlu aerodinamik taşıyıcı.'],
  ['Model 3 Karbon Spoiler', 'model-3-accessories', 'model-3', 'spoiler', ['black'], 26500, 'Gerçek karbon fiberden, fabrika hattına uyumlu spoiler.'],
  ['Model 3 Araç Örtüsü', 'model-3-accessories', 'model-3', 'cover', ['graphite'], 12400, 'Şarj kapağı bölmeli, iç mekân için araç örtüsü.'],
  ['Model 3 19" Kış Jant Seti', 'model-3-accessories', 'model-3', 'wheel', ['silver'], 89000, 'Dengelenmiş ve takılmaya hazır dörtlü kış seti.'],
  ['Model 3 Ekran Koruyucu', 'model-3-accessories', 'model-3', 'screen', ['black'], 1690, 'Parmak izini ve yansımayı azaltan temperli cam.'],

  ['Model X Her Mevsim Paspas Seti', 'model-x-accessories', 'model-x', 'mat', ['black'], 9400, 'Üç sıra koltuk için tam kapsama sağlayan paspas seti.', { 'Koltuk Düzeni': ['5 Koltuk', '6 Koltuk', '7 Koltuk'] }],
  ['Model X Evcil Hayvan Örtüsü', 'model-x-accessories', 'model-x', 'petliner', ['graphite'], 5900, 'Arka koltuğu tüy ve çizikten koruyan, yıkanabilir örtü.'],
  ['Model X Bagaj Havuzu', 'model-x-accessories', 'model-x', 'liner', ['black'], 5600, 'Üçüncü sıra katlıyken de kullanılabilen bagaj havuzu.'],
  ['Model X Cam Güneşliği', 'model-x-accessories', 'model-x', 'sunshade', ['graphite'], 4900, 'Panoramik ön cam için iki parçalı güneşlik.'],
  ['Model X Çeki Demiri Paketi', 'model-x-accessories', 'model-x', 'hitch', ['graphite'], 38900, 'Kablo demeti ve römork modu desteğiyle çeki paketi.'],
  ['Model X Bisiklet Taşıyıcı', 'model-x-accessories', 'model-x', 'rack', ['black'], 24900, 'Çeki demirine takılan, eğilebilen ikili bisiklet taşıyıcı.'],
  ['Model X Koltuk Arkası Koruma', 'model-x-accessories', 'model-x', 'organizer', ['black'], 1950, 'Tablet cepli, çocuk ayaklarına karşı koltuk koruması.'],
  ['Model X Çocuk Koltuğu Altlığı', 'model-x-accessories', 'model-x', 'petliner', ['black'], 1790, 'Döşemede iz kalmasını önleyen kaymaz altlık.'],

  ['Model Y Her Mevsim Paspas Seti', 'model-y-accessories', 'model-y', 'mat', ['black'], 7200, 'Kar, çamur ve suya karşı yüksek kenarlı paspas seti.'],
  ['Model Y Bagaj Havuzu', 'model-y-accessories', 'model-y', 'liner', ['black'], 4950, 'Alt bölmeye kolay erişim için katlanan bagaj havuzu.'],
  ['Model Y Cam Tavan Güneşliği', 'model-y-accessories', 'model-y', 'sunshade', ['graphite'], 4200, 'Cam tavanın tamamını kaplayan ısı kesici güneşlik.'],
  ['Model Y Tavan Taşıyıcı', 'model-y-accessories', 'model-y', 'rack', ['black'], 18900, 'Rüzgâr sesini azaltan profilli, kilitli taşıyıcı.'],
  ['Model Y Bagaj Perdesi', 'model-y-accessories', 'model-y', 'cover', ['black'], 6400, 'Bagajdaki eşyayı gözden saklayan katlanır perde.'],
  ['Model Y Evcil Hayvan Örtüsü', 'model-y-accessories', 'model-y', 'petliner', ['graphite'], 4900, 'Hamak tipi, su geçirmez arka koltuk örtüsü.'],
  ['Model Y Çamurluk Seti', 'model-y-accessories', 'model-y', 'flap', ['black'], 2050, 'Kış yolları için geniş yüzeyli çamurluk seti.'],
  ['Model Y Çeki Demiri', 'model-y-accessories', 'model-y', 'hitch', ['graphite'], 34900, 'Çıkarılabilir topuzlu, 1.600 kg kapasiteli çeki demiri.'],
  ['Model Y Yan Bölme Kutusu', 'model-y-accessories', 'model-y', 'organizer', ['black'], 1650, 'Bagaj yan boşluklarını kapaklı kutuya çevirir.'],
  ['Model Y 20" Jant Seti', 'model-y-accessories', 'model-y', 'wheel', ['graphite', 'silver'], 98000, 'Hafif alaşımlı, basınç sensörlü dörtlü jant seti.'],
  ['Model Y Şişme Yatak', 'model-y-accessories', 'model-y', 'bed', ['graphite'], 8900, 'Arka koltuklar katlandığında düz uyku alanı sağlar.'],

  ['Cybertruck Kasa Çadırı', 'cybertruck-accessories', 'cybertruck', 'tent', ['sand'], 62000, 'Kasaya bağlanan, iki kişilik dört mevsim çadır.'],
  ['Cybertruck Tavan Barları', 'cybertruck-accessories', 'cybertruck', 'rack', ['black'], 21900, 'Kürek, kano ve çanta için yük barları.'],
  ['Cybertruck Kasa Bölücü', 'cybertruck-accessories', 'cybertruck', 'organizer', ['graphite'], 11900, 'Yükün kaymasını önleyen L raylı bölücü.'],
  ['Cybertruck Paspas Seti', 'cybertruck-accessories', 'cybertruck', 'mat', ['black'], 8900, 'Derin kanallı, hortumla yıkanabilen paspaslar.'],
  ['Cybertruck Yedek Lastik Kiti', 'cybertruck-accessories', 'cybertruck', 'wheel', ['black'], 49900, '35 inç arazi lastiği, kriko ve bijon anahtarıyla birlikte.'],
  ['Cybertruck Işık Barı', 'cybertruck-accessories', 'cybertruck', 'lightbar', ['white'], 32900, 'Tavan hattına oturan yüksek verimli LED bar.'],
  ['Cybertruck Kasa Matı', 'cybertruck-accessories', 'cybertruck', 'liner', ['black'], 9800, 'Darbe emici kauçuktan kaymaz kasa matı.'],
  ['Cybertruck Kamp Mutfağı', 'cybertruck-accessories', 'cybertruck', 'cooler', ['silver'], 74500, 'Kasadan çıkan tezgâh, ocak ve kesme tahtası modülü.'],
  ['Cybertruck Model Araç 1:18', 'cybertruck-accessories', 'cybertruck', 'toycar', ['silver'], 9900, 'Açılan kapakları olan koleksiyonluk metal model.'],

  ['Klasik Kapüşonlu', 'apparel', 'tesla-apparel', 'hoodie', ['black', 'graphite', 'white'], 3450, 'Kalın pamuklu kumaş, kanguru cep ve rahat kalıp.', { Beden: SIZES }],
  ['Fermuarlı Sweatshirt', 'apparel', 'tesla-apparel', 'hoodie', ['graphite', 'blue'], 3790, 'Çift yönlü fermuarlı, içi şardonlu sweatshirt.', { Beden: SIZES }],
  ['Minimal Tişört', 'apparel', 'tesla-apparel', 'tshirt', ['black', 'white', 'red'], 1190, 'Yumuşak penye kumaştan, göğüs baskılı tişört.', { Beden: SIZES }],
  ['Kadın Relax Tişört', 'apparel', 'tesla-apparel', 'tshirt', ['white', 'sand'], 1190, 'Düşük omuzlu, organik pamuklu kadın tişörtü.', { Beden: SIZES }],
  ['Dağ Baskılı Tişört', 'apparel', 'cybertruck', 'tshirt', ['graphite'], 1290, 'Dağ silueti çizimli, yıkanmış görünümlü tişört.', { Beden: SIZES }],
  ['Uzun Kollu Teknik Üst', 'apparel', 'tesla-apparel', 'longsleeve', ['black', 'blue'], 1890, 'Nem uzaklaştıran, dikişsiz omuzlu teknik üst.', { Beden: SIZES }],
  ['Kapitone Ceket', 'apparel', 'tesla-apparel', 'jacket', ['black', 'sand'], 7900, 'Hafif dolgulu, rüzgâr kesen gündelik ceket.', { Beden: SIZES }],
  ['Pist Ceketi', 'apparel', 'roadster', 'jacket', ['red', 'black'], 8900, 'Roadster esintili, dik yakalı yarış ceketi.', { Beden: SIZES }],
  ['Çocuk Kapüşonlu', 'apparel', 'tesla-apparel', 'hoodie', ['red', 'blue'], 1990, 'Esnek ribanalı, yumuşak iç yüzeyli çocuk sweatshirtü.', { Yaş: KID_SIZES }],
  ['Çocuk Roket Tişörtü', 'apparel', 'roadster', 'tshirt', ['blue'], 790, 'Karanlıkta parlayan baskılı çocuk tişörtü.', { Yaş: KID_SIZES }],
  ['Örme Bere', 'apparel', 'tesla-apparel', 'beanie', ['black', 'graphite', 'red'], 890, 'Çift katlı, kaşındırmayan örme bere.'],
  ['Kavisli Şapka', 'apparel', 'tesla-apparel', 'cap', ['black', 'white'], 990, 'Ayarlanabilir arka bantlı, işlemeli şapka.'],
  ['Günlük Çorap 3\'lü', 'apparel', 'tesla-apparel', 'socks', ['black', 'white'], 590, 'Topuk ve burnu güçlendirilmiş üç çift çorap.', { Numara: ['36-40', '41-45'] }],

  ['Çelik Termos 750 ml', 'lifestyle', 'cybertruck', 'bottle', ['silver', 'black'], 1690, 'Çift cidarlı, 12 saat sıcak tutan çelik termos.'],
  ['Seyahat Kupası', 'lifestyle', 'tesla-apparel', 'mug', ['black', 'white', 'red'], 1190, 'Sızdırmaz kapaklı, araç bardaklığına uyan kupa.'],
  ['Seramik Kahve Kupası', 'lifestyle', 'model-s', 'mug', ['graphite'], 690, 'Mat sırlı, 350 ml seramik kupa.'],
  ['Masaüstü Şarj İstasyonu', 'lifestyle', 'tesla-energy', 'desktopcharger', ['white', 'red'], 1890, 'Telefon kablonuzu saklayan minyatür istasyon.'],
  ['Kablosuz Powerbank 10.000 mAh', 'lifestyle', 'tesla-energy', 'powerbank', ['white', 'black'], 2790, 'Manyetik tutuşlu, hızlı şarj destekli powerbank.'],
  ['Roadster Model Araç 1:18', 'lifestyle', 'roadster', 'toycar', ['red'], 8900, 'Elde boyanmış, döner tekerli koleksiyon modeli.'],
  ['Model S Çocuk Arabası', 'lifestyle', 'model-s', 'toycar', ['blue', 'white'], 24900, 'Işıkları ve kornası çalışan akülü çocuk arabası.'],
  ['Model 3 Model Araç 1:43', 'lifestyle', 'model-3', 'toycar', ['white', 'graphite'], 1990, 'Vitrin kutulu küçük ölçek model.'],
  ['Hafta Sonu Çantası', 'lifestyle', 'model-x', 'bag', ['black', 'sand'], 5900, 'Bagaj ölçülerine göre tasarlanmış 40 litrelik çanta.'],
  ['Sırt Çantası 22 L', 'lifestyle', 'model-y', 'backpack', ['black', 'graphite'], 4900, 'Dizüstü bölmeli, su itici günlük sırt çantası.'],
  ['Cam Karaf', 'lifestyle', 'tesla-energy', 'decanter', ['glass'], 4250, 'İnce boyunlu, el üfleme cam karaf.'],
  ['Anahtar Kart Bilekliği', 'lifestyle', 'model-3', 'band', ['black', 'red'], 890, 'Spor yaparken aracı açan silikon bileklik.'],
  ['Tasarım Şemsiye', 'lifestyle', 'model-s', 'umbrella', ['black'], 1590, 'Ters kapanan, rüzgâra dayanıklı şemsiye.'],
  ['Roadster Anahtarlık', 'lifestyle', 'roadster', 'keychain', ['red', 'silver'], 650, 'Araç siluetinde döküm metal anahtarlık.'],
  ['Roadster Poster', 'lifestyle', 'roadster', 'poster', ['red'], 750, 'Mat kâğıda baskı, 50 x 70 cm teknik çizim poster.'],

  ['Kabin Hava Filtresi', 'parts', 'model-3', 'filter', ['white'], 1750, 'Polen ve kokuyu azaltan aktif karbonlu ikili filtre.'],
  ['HEPA Filtre', 'parts', 'model-y', 'filter', ['white'], 3900, 'Geniş yüzeyli, yüksek verimli kabin filtresi.'],
  ['Silecek Takımı', 'parts', 'model-y', 'wiper', ['black'], 1690, 'Kauçuk karışımı yenilenmiş çift silecek.'],
  ['Arka Silecek', 'parts', 'model-x', 'wiper', ['black'], 790, 'Kolay takılan arka cam sileceği.'],
  ['Aero Jant Kapağı 4\'lü', 'parts', 'model-3', 'wheel', ['black'], 5200, 'Sürtünmeyi azaltan 18 inç jant kapağı seti.'],
  ['Bijon Kapağı Seti', 'parts', 'model-s', 'lugnut', ['silver', 'black'], 990, 'Orta kapak ve sökme aparatıyla bijon kapakları.'],
  ['Boya Rötuş Kalemi', 'parts', 'model-3', 'paint', ['red', 'white', 'blue'], 1290, 'Küçük çizikler için astar ve vernikli rötuş seti.'],
  ['Lastik Tamir Kiti', 'parts', 'model-y', 'toolkit', ['black'], 3450, 'Kompresör ve dolgu sıvısıyla acil durum kiti.'],
  ['12V Akü', 'parts', 'model-s', 'battery12', ['black'], 7900, 'Destek sistemi için bakım gerektirmeyen akü.'],
  ['Anahtar Kart 2\'li', 'parts', 'model-3', 'keycard', ['black'], 1650, 'Araca tanıtılabilen iki yedek anahtar kart.'],
  ['Uzaktan Kumanda Anahtar', 'parts', 'model-x', 'keyfob', ['black', 'white'], 6900, 'Kapı ve bagaj kontrolü için kumanda.'],

  ['Ev Bataryası 13,5 kWh', 'energy', 'tesla-energy', 'battery', ['white'], 389000, 'Elektrik kesintisinde evinizi besleyen duvar tipi batarya.', { Montaj: ['Duvar', 'Zemin'] }],
  ['Batarya Genişletme Modülü', 'energy', 'tesla-energy', 'battery', ['graphite'], 249000, 'Mevcut ev bataryasına kapasite ekleyen modül.'],
  ['Enerji Yönetim Paneli', 'energy', 'tesla-energy', 'gateway', ['white'], 58900, 'Şebeke, güneş ve batarya akışını yöneten panel.'],
  ['Güneş Paneli 420 W', 'energy', 'tesla-energy', 'solar', ['black'], 9800, 'Çerçevesiz görünümlü, yarım hücreli güneş paneli.'],
  ['Güneş Çatı Karosu', 'energy', 'tesla-energy', 'solar', ['graphite'], 4200, 'Kiremit görünümlü, temperli cam güneş karosu.'],
  ['Hibrit İnverter 10 kW', 'energy', 'tesla-energy', 'gateway', ['graphite'], 84500, 'Dört girişli, sessiz çalışan hibrit inverter.', { Güç: ['5 kW', '10 kW'] }],
  ['Taşınabilir Güneş Paneli', 'energy', 'tesla-energy', 'solar', ['blue'], 16900, 'Katlanabilir, kamp için 200 W güneş paneli.'],
  ['Taşınabilir Güç İstasyonu', 'energy', 'tesla-energy', 'powerbank', ['graphite'], 42900, '2 kWh kapasiteli, tekerlekli güç kaynağı.']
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
  featured: ['model-3', 'model-y', 'cybertruck', 'tesla-energy'].includes(id)
}))

const campaigns = [
  { id: 'kis-hazirligi', title: 'Kış Hazırlığı', slug: 'kis-hazirligi', description: 'Model Y aksesuarlarında sepette %15 indirim.', discountType: 'percentage', discountValue: 15, code: 'KIS15', categoryId: 'model-y-accessories', startDate: '2026-11-15T00:00:00Z', endDate: '2027-12-31T23:59:59Z', bannerImage: '/images/campaigns/kis-hazirligi.svg' },
  { id: 'gardirop', title: 'Gardırop Yenileme', slug: 'gardirop', description: 'Giyim ürünlerinde sepette %20 indirim.', discountType: 'percentage', discountValue: 20, code: 'GIYIM20', categoryId: 'apparel', startDate: '2026-12-01T00:00:00Z', endDate: '2027-12-31T23:59:59Z', bannerImage: '/images/campaigns/gardirop.svg' },
  { id: 'evde-sarj', title: 'Evde Şarj Günleri', slug: 'evde-sarj', description: 'Şarj ürünlerinde 15.000 TL üzeri alışverişe 1.500 TL indirim.', discountType: 'fixed', discountValue: 1500, code: 'SARJ1500', minSpend: 15000, categoryId: 'charging', startDate: '2026-12-01T00:00:00Z', endDate: '2027-12-31T23:59:59Z', bannerImage: '/images/campaigns/evde-sarj.svg' },
  { id: 'hosgeldin', title: 'Hoş Geldin İndirimi', slug: 'hosgeldin', description: '2.000 TL üzeri ilk siparişinizde 250 TL indirim.', discountType: 'fixed', discountValue: 250, code: 'MERHABA250', minSpend: 2000, startDate: '2026-01-01T00:00:00Z', endDate: '2027-12-31T23:59:59Z', bannerImage: '/images/campaigns/hosgeldin.svg' },
  { id: 'yaz-2026', title: 'Yaz Yolculuğu', slug: 'yaz-2026', description: 'Yaşam tarzı ürünlerinde %10 indirim. Bu kampanya sona erdi.', discountType: 'percentage', discountValue: 10, code: 'YAZ10', categoryId: 'lifestyle', startDate: '2026-06-01T00:00:00Z', endDate: '2026-08-31T23:59:59Z', bannerImage: '/images/campaigns/yaz-2026.svg' }
]

const banners = [
  { id: 'shop-hero', title: 'Yolculuğa hazır', subtitle: 'Aracınıza tam uyumlu aksesuarlar.', ctaText: 'Aksesuarları Gör', ctaLink: '/category/model-y-accessories', imageUrl: '/images/campaigns/kis-hazirligi.svg', position: 'hero', order: 1, isActive: true },
  { id: 'shop-promo-sarj', title: 'Evde Şarj', subtitle: 'Güne dolu bataryayla başlayın.', ctaText: 'Şarj Ürünleri', ctaLink: '/category/charging', imageUrl: '/images/campaigns/evde-sarj.svg', position: 'promo', order: 1, isActive: true },
  { id: 'shop-promo-giyim', title: 'Yeni Sezon Giyim', subtitle: 'Sade çizgiler, rahat kalıplar.', ctaText: 'Giyimi Keşfet', ctaLink: '/category/apparel', imageUrl: '/images/campaigns/gardirop.svg', position: 'promo', order: 2, isActive: true }
]

const spec = (name, value) => ({ name, value })
const vehicles = [
  { id: 'model-y', name: 'Model Y', kind: 'vehicle', body: 'suv', tagline: 'Herkes için yer, her yol için güç', description: 'Beş yetişkine rahat alan, geniş bagaj ve günlük kullanıma uygun menzil sunan orta boy SUV.', basePrice: 2390000, colors: ['white', 'black', 'blue', 'red', 'graphite'], specs: [spec('Menzil', '565 km'), spec('0-100 km/s', '5,0 sn'), spec('Azami hız', '217 km/s'), spec('Koltuk', '5'), spec('Bagaj', '2.100 L')] },
  { id: 'model-3', name: 'Model 3', kind: 'vehicle', body: 'sedan', tagline: 'Sade, sessiz ve çevik', description: 'Düşük sürtünmeli gövdesi ve sade kabiniyle verimliliği öne çıkaran sedan.', basePrice: 2190000, colors: ['white', 'black', 'blue', 'red', 'graphite'], specs: [spec('Menzil', '629 km'), spec('0-100 km/s', '4,4 sn'), spec('Azami hız', '201 km/s'), spec('Koltuk', '5'), spec('Bagaj', '682 L')] },
  { id: 'model-s', name: 'Model S', kind: 'vehicle', body: 'sedan', tagline: 'Uzun yolun amiral gemisi', description: 'Uzun menzil, yüksek performans ve ferah bir kabini birleştiren büyük sedan.', basePrice: 5490000, colors: ['white', 'black', 'red', 'silver'], specs: [spec('Menzil', '634 km'), spec('0-100 km/s', '3,2 sn'), spec('Azami hız', '250 km/s'), spec('Koltuk', '5'), spec('Bagaj', '793 L')] },
  { id: 'model-x', name: 'Model X', kind: 'vehicle', body: 'suv', tagline: 'Ailenin tamamı için', description: 'Yedi kişiye kadar koltuk düzeni ve yüksek çekme kapasitesi sunan büyük SUV.', basePrice: 5990000, colors: ['white', 'black', 'blue', 'silver'], specs: [spec('Menzil', '576 km'), spec('0-100 km/s', '3,9 sn'), spec('Azami hız', '250 km/s'), spec('Koltuk', '7'), spec('Bagaj', '2.614 L')] },
  { id: 'cybertruck', name: 'Cybertruck', kind: 'vehicle', body: 'truck', tagline: 'Yük taşır, yol seçmez', description: 'Geniş kasası ve yüksek şasisiyle iş ve macera için tasarlanmış pikap.', basePrice: 6490000, colors: ['silver', 'black'], specs: [spec('Menzil', '547 km'), spec('0-100 km/s', '4,3 sn'), spec('Azami hız', '180 km/s'), spec('Koltuk', '5'), spec('Çekme', '4.990 kg')] },
  { id: 'roadster', name: 'Roadster', kind: 'vehicle', body: 'roadster', tagline: 'Hız için çizildi', description: 'Çıkarılabilir cam tavanlı, dört koltuklu elektrikli spor otomobil konsepti.', basePrice: 9900000, colors: ['red', 'white', 'black'], specs: [spec('Menzil', '1.000 km (hedef)'), spec('0-100 km/s', '2,1 sn (hedef)'), spec('Azami hız', '400 km/s (hedef)'), spec('Koltuk', '4')] },
  { id: 'powerwall', name: 'Powerwall', kind: 'energy', body: 'battery', tagline: 'Kesintide bile ışıklar açık', description: 'Güneşten veya şebekeden gelen enerjiyi depolayan, kesintide otomatik devreye giren ev bataryası.', basePrice: 389000, colors: ['white'], specs: [spec('Kapasite', '13,5 kWh'), spec('Sürekli güç', '11,5 kW'), spec('Garanti', '10 yıl'), spec('Montaj', 'Duvar / zemin')] },
  { id: 'megapack', name: 'Megapack', kind: 'energy', body: 'battery', tagline: 'Şebeke ölçeğinde depolama', description: 'Santral ve işletmeler için konteyner tipi enerji depolama çözümü.', basePrice: 0, colors: ['white'], specs: [spec('Kapasite', '3,9 MWh'), spec('Güç', '1,9 MW'), spec('Kurulum', 'Hazır modül'), spec('Kullanım', 'Ticari')] }
].map(v => ({ ...v, slug: v.id, image: `/images/vehicles/${v.id}.svg`, sceneImage: `/images/scenes/${v.id}.svg` }))

// Çalışma saatleri ile servis ve şarj noktaları örnektir.
const locations = [
  { id: 'akasya', name: 'Tesla Akasya AVM', city: 'İstanbul', district: 'Üsküdar', type: 'store', address: 'Çeçen Sk. No 25, Üsküdar/İstanbul', hours: 'Her gün 10:00 - 22:00', lat: 41.0016, lng: 29.0549 },
  { id: 'meydan', name: 'Tesla Meydan AVM', city: 'İstanbul', district: 'Ümraniye', type: 'store', address: 'Balkan Cd. No 62, Ümraniye/İstanbul', hours: 'Her gün 10:00 - 22:00', lat: 41.0237, lng: 29.126 },
  { id: 'forum', name: 'Tesla Forum İstanbul', city: 'İstanbul', district: 'Bayrampaşa', type: 'store', address: 'Paşa Cd., Bayrampaşa/İstanbul', hours: 'Her gün 10:00 - 22:00', lat: 41.0491, lng: 28.8993 },
  { id: 'kagithane', name: 'Tesla Kağıthane', city: 'İstanbul', district: 'Kağıthane', type: 'store', address: 'Cendere Cd. No 9, Kağıthane/İstanbul', hours: 'Her gün 10:00 - 22:00', lat: 41.0867, lng: 28.9809 },
  { id: 'istanbul-servis', name: 'İstanbul Servis', city: 'İstanbul', district: 'Kağıthane', type: 'service', address: 'Kağıthane/İstanbul', hours: 'Pzt - Cum 09:00 - 18:00', lat: 41.079, lng: 28.972 },
  { id: 'ankara', name: 'Ankara Servis', city: 'Ankara', district: 'Çankaya', type: 'service', address: 'Çankaya/Ankara', hours: 'Pzt - Cum 09:00 - 18:00', lat: 39.9208, lng: 32.854 },
  { id: 'ankara-hizli', name: 'Ankara Hızlı Şarj', city: 'Ankara', district: 'Gölbaşı', type: 'charger', address: 'Gölbaşı/Ankara', hours: '7/24 açık', lat: 39.7925, lng: 32.8067 },
  { id: 'bolu-hizli', name: 'Bolu Hızlı Şarj', city: 'Bolu', district: 'Merkez', type: 'charger', address: 'Merkez/Bolu', hours: '7/24 açık', lat: 40.7333, lng: 31.611 },
  { id: 'izmir-hizli', name: 'İzmir Hızlı Şarj', city: 'İzmir', district: 'Bornova', type: 'charger', address: 'Bornova/İzmir', hours: '7/24 açık', lat: 38.4662, lng: 27.2192 }
]

const files = { products, categories, collections, reviews, campaigns, banners, vehicles, locations }
for (const [name, data] of Object.entries(files)) {
  writeFileSync(join(outDir, `${name}.json`), JSON.stringify(data, null, 2) + '\n')
  console.log(`${name}.json: ${data.length} kayıt`)
}
if (new Set(products.map(p => p.slug)).size !== products.length) throw new Error('Tekrarlanan ürün slug değeri var')
