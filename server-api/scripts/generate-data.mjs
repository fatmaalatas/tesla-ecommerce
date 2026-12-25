/**
 * Örnek katalog verisini üretir: src/data/*.json
 * Çalıştırma: npm run data (server-api içinde)
 * Bütün ürün adı, açıklama, fiyat ve yorumlar bu proje için yazılmış örnek veridir.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data')
mkdirSync(outDir, { recursive: true })
// Her ürünün renkleri ve o renge ait fotoğraf dosyası; renk listesi eldeki fotoğraflara göredir.
const photos = JSON.parse(readFileSync(new URL('./product-photos.json', import.meta.url), 'utf8'))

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

// [ad, kategori, seri, ürün tipi, fiyat (TL), açıklama, seçenekler]
const rows = [
  ['Duvar Tipi Şarj Ünitesi', 'charging', 'tesla-energy', 'charger', 21900, 'Garajınız için 22 kW\'a kadar güç veren, telefondan yönetilebilen duvar tipi şarj ünitesi.', { 'Kablo Uzunluğu': ['2,6 m', '7,3 m'] }],
  ['Mobil Şarj Kiti', 'charging', 'tesla-energy', 'cable', 11900, 'Standart prizden şarj için taşınabilir kit; çantası ve priz başlığı kutudadır.'],
  ['Tip 2 Şarj Kablosu', 'charging', 'tesla-energy', 'cable', 8450, 'Halka açık AC istasyonları için üç fazlı, esnek Tip 2 kablo.', { 'Uzunluk': ['5 m', '7 m'] }],
  ['CCS Hızlı Şarj Adaptörü', 'charging', 'tesla-energy', 'adapter', 7900, 'Uyumlu araçlarda üçüncü parti DC istasyonlarını kullanmanızı sağlar.'],
  ['Schuko Priz Başlığı', 'charging', 'tesla-energy', 'adapter', 1690, 'Mobil şarj kiti için ev tipi priz başlığı.'],
  ['CEE Kırmızı 16A Başlık', 'charging', 'tesla-energy', 'adapter', 1890, 'Trifaze endüstriyel prizlerden 11 kW şarj için başlık.'],
  ['CEE Mavi 32A Başlık', 'charging', 'tesla-energy', 'adapter', 1890, 'Kamp ve karavan prizleri için monofaze başlık.'],
  ['Şarj Kablosu Düzenleyici', 'charging', 'tesla-energy', 'organizer', 1450, 'Kabloyu duvarda toplu ve yerden yüksek tutan askı.'],
  ['Şarj Ünitesi Ayağı', 'charging', 'tesla-energy', 'pedestal', 14900, 'Duvar bulunmayan alanlar için paslanmaz çelik zemin ayağı.', { 'Tip': ['Tekli', 'Çiftli'] }],
  ['Mobil Kit Taşıma Çantası', 'charging', 'tesla-energy', 'bag', 1290, 'Kablo ve başlıklar için bölmeli, su itici çanta.'],

  ['Model S Her Mevsim Paspas Seti', 'model-s-accessories', 'model-s', 'mat', 7900, 'Yüksek kenarlı, kolay yıkanan üç parçalı paspas seti.'],
  ['Model S Bagaj Havuzu', 'model-s-accessories', 'model-s', 'liner', 5400, 'Bagaj tabanını sıvı ve çamurdan koruyan tek parça havuz.'],
  ['Model S Cam Tavan Güneşliği', 'model-s-accessories', 'model-s', 'sunshade', 4600, 'Kabini serin tutan, dakikalar içinde takılan katlanır güneşlik.'],
  ['Model S Araç Örtüsü', 'model-s-accessories', 'model-s', 'cover', 13900, 'Nefes alan kumaşı sayesinde kapalı alanda boyayı korur.'],
  ['Model S Çamurluk Seti', 'model-s-accessories', 'model-s', 'flap', 2350, 'Delme gerektirmeyen dört parçalı çamurluk seti.'],
  ['Model S Ön Bagaj Düzenleyici', 'model-s-accessories', 'model-s', 'organizer', 3200, 'Ön bagaj için ayarlanabilir bölmeli düzenleyici.'],
  ['Model S Kapı Eşiği Koruması', 'model-s-accessories', 'model-s', 'sill', 2900, 'Eşikleri çizilmeye karşı koruyan fırçalanmış metal kaplama.'],
  ['Model S 21" Kış Jant Seti', 'model-s-accessories', 'model-s', 'wheel', 139000, 'Kış lastikleriyle birlikte, basınç sensörlü dörtlü set.'],

  ['Model 3 Her Mevsim Paspas Seti', 'model-3-accessories', 'model-3', 'mat', 6900, 'Taban hatlarını birebir izleyen, kaymaz termoplastik paspas.'],
  ['Model 3 Bagaj Havuzu', 'model-3-accessories', 'model-3', 'liner', 4700, 'Alışveriş ve kamp malzemeleri için yüksek kenarlı havuz.'],
  ['Model 3 Cam Tavan Güneşliği', 'model-3-accessories', 'model-3', 'sunshade', 3900, 'Isıyı azaltan file yapılı güneşlik; taşıma kılıfıyla gelir.'],
  ['Model 3 Çamurluk Seti', 'model-3-accessories', 'model-3', 'flap', 1950, 'Taş sıçramalarına karşı dört parça koruma.'],
  ['Model 3 Telefon Şarj Yüzeyi', 'model-3-accessories', 'model-3', 'phonepad', 4200, 'İki telefonu aynı anda kablosuz şarj eden konsol yüzeyi.'],
  ['Model 3 Konsol Düzenleyici', 'model-3-accessories', 'model-3', 'organizer', 1250, 'Orta konsol için iki katlı, keçe kaplı bölme.'],
  ['Model 3 Tavan Taşıyıcı', 'model-3-accessories', 'model-3', 'rack', 17900, 'Bisiklet ve kayak aparatlarıyla uyumlu aerodinamik taşıyıcı.'],
  ['Model 3 Karbon Spoiler', 'model-3-accessories', 'model-3', 'spoiler', 26500, 'Gerçek karbon fiberden, fabrika hattına uyumlu spoiler.'],
  ['Model 3 Araç Örtüsü', 'model-3-accessories', 'model-3', 'cover', 12400, 'Şarj kapağı bölmeli, iç mekân için araç örtüsü.'],
  ['Model 3 19" Kış Jant Seti', 'model-3-accessories', 'model-3', 'wheel', 89000, 'Dengelenmiş ve takılmaya hazır dörtlü kış seti.'],
  ['Model 3 Ekran Koruyucu', 'model-3-accessories', 'model-3', 'screen', 1690, 'Parmak izini ve yansımayı azaltan temperli cam.'],

  ['Model X Her Mevsim Paspas Seti', 'model-x-accessories', 'model-x', 'mat', 9400, 'Üç sıra koltuk için tam kapsama sağlayan paspas seti.', { 'Koltuk Düzeni': ['5 Koltuk', '6 Koltuk', '7 Koltuk'] }],
  ['Model X Evcil Hayvan Örtüsü', 'model-x-accessories', 'model-x', 'petliner', 5900, 'Arka koltuğu tüy ve çizikten koruyan, yıkanabilir örtü.'],
  ['Model X Bagaj Havuzu', 'model-x-accessories', 'model-x', 'liner', 5600, 'Üçüncü sıra katlıyken de kullanılabilen bagaj havuzu.'],
  ['Model X Cam Güneşliği', 'model-x-accessories', 'model-x', 'sunshade', 4900, 'Panoramik ön cam için iki parçalı güneşlik.'],
  ['Model X Çeki Demiri Paketi', 'model-x-accessories', 'model-x', 'hitch', 38900, 'Kablo demeti ve römork modu desteğiyle çeki paketi.'],
  ['Model X Bisiklet Taşıyıcı', 'model-x-accessories', 'model-x', 'rack', 24900, 'Çeki demirine takılan, eğilebilen ikili bisiklet taşıyıcı.'],
  ['Model X Koltuk Arkası Koruma', 'model-x-accessories', 'model-x', 'organizer', 1950, 'Tablet cepli, çocuk ayaklarına karşı koltuk koruması.'],
  ['Model X Çocuk Koltuğu Altlığı', 'model-x-accessories', 'model-x', 'petliner', 1790, 'Döşemede iz kalmasını önleyen kaymaz altlık.'],

  ['Model Y Her Mevsim Paspas Seti', 'model-y-accessories', 'model-y', 'mat', 7200, 'Kar, çamur ve suya karşı yüksek kenarlı paspas seti.'],
  ['Model Y Bagaj Havuzu', 'model-y-accessories', 'model-y', 'liner', 4950, 'Alt bölmeye kolay erişim için katlanan bagaj havuzu.'],
  ['Model Y Cam Tavan Güneşliği', 'model-y-accessories', 'model-y', 'sunshade', 4200, 'Cam tavanın tamamını kaplayan ısı kesici güneşlik.'],
  ['Model Y Tavan Taşıyıcı', 'model-y-accessories', 'model-y', 'rack', 18900, 'Rüzgâr sesini azaltan profilli, kilitli taşıyıcı.'],
  ['Model Y Bagaj Perdesi', 'model-y-accessories', 'model-y', 'cover', 6400, 'Bagajdaki eşyayı gözden saklayan katlanır perde.'],
  ['Model Y Evcil Hayvan Örtüsü', 'model-y-accessories', 'model-y', 'petliner', 4900, 'Hamak tipi, su geçirmez arka koltuk örtüsü.'],
  ['Model Y Çamurluk Seti', 'model-y-accessories', 'model-y', 'flap', 2050, 'Kış yolları için geniş yüzeyli çamurluk seti.'],
  ['Model Y Çeki Demiri', 'model-y-accessories', 'model-y', 'hitch', 34900, 'Çıkarılabilir topuzlu, 1.600 kg kapasiteli çeki demiri.'],
  ['Model Y Yan Bölme Kutusu', 'model-y-accessories', 'model-y', 'organizer', 1650, 'Bagaj yan boşluklarını kapaklı kutuya çevirir.'],
  ['Model Y 20" Jant Seti', 'model-y-accessories', 'model-y', 'wheel', 98000, 'Hafif alaşımlı, basınç sensörlü dörtlü jant seti.'],
  ['Model Y Şişme Yatak', 'model-y-accessories', 'model-y', 'bed', 8900, 'Arka koltuklar katlandığında düz uyku alanı sağlar.'],

  ['Cybertruck Kasa Çadırı', 'cybertruck-accessories', 'cybertruck', 'tent', 62000, 'Kasaya bağlanan, iki kişilik dört mevsim çadır.'],
  ['Cybertruck Tavan Barları', 'cybertruck-accessories', 'cybertruck', 'rack', 21900, 'Kürek, kano ve çanta için yük barları.'],
  ['Cybertruck Kasa Bölücü', 'cybertruck-accessories', 'cybertruck', 'organizer', 11900, 'Yükün kaymasını önleyen L raylı bölücü.'],
  ['Cybertruck Paspas Seti', 'cybertruck-accessories', 'cybertruck', 'mat', 8900, 'Derin kanallı, hortumla yıkanabilen paspaslar.'],
  ['Cybertruck Yedek Lastik Kiti', 'cybertruck-accessories', 'cybertruck', 'wheel', 49900, '35 inç arazi lastiği, kriko ve bijon anahtarıyla birlikte.'],
  ['Cybertruck Işık Barı', 'cybertruck-accessories', 'cybertruck', 'lightbar', 32900, 'Tavan hattına oturan yüksek verimli LED bar.'],
  ['Cybertruck Kasa Matı', 'cybertruck-accessories', 'cybertruck', 'liner', 9800, 'Darbe emici kauçuktan kaymaz kasa matı.'],
  ['Cybertruck Kamp Mutfağı', 'cybertruck-accessories', 'cybertruck', 'cooler', 74500, 'Kasadan çıkan tezgâh, ocak ve kesme tahtası modülü.'],
  ['Cybertruck Model Araç 1:18', 'cybertruck-accessories', 'cybertruck', 'toycar', 9900, 'Açılan kapakları olan koleksiyonluk metal model.'],

  ['Klasik Kapüşonlu', 'apparel', 'tesla-apparel', 'hoodie', 3450, 'Kalın pamuklu kumaş, kanguru cep ve rahat kalıp.', { Beden: SIZES }],
  ['Kanguru Cepli Sweatshirt', 'apparel', 'tesla-apparel', 'hoodie', 3790, 'Kordonlu kapüşonlu, içi şardonlu sweatshirt.', { Beden: SIZES }],
  ['Minimal Tişört', 'apparel', 'tesla-apparel', 'tshirt', 1190, 'Yumuşak penye kumaştan, göğüs baskılı tişört.', { Beden: SIZES }],
  ['Kadın Relax Tişört', 'apparel', 'tesla-apparel', 'tshirt', 1190, 'Düşük omuzlu, organik pamuklu kadın tişörtü.', { Beden: SIZES }],
  ['Yıkanmış Pamuk Tişört', 'apparel', 'cybertruck', 'tshirt', 1290, 'Yıkanmış görünümlü, baskısız pamuklu tişört.', { Beden: SIZES }],
  ['Uzun Kollu Teknik Üst', 'apparel', 'tesla-apparel', 'longsleeve', 1890, 'Nem uzaklaştıran, dikişsiz omuzlu teknik üst.', { Beden: SIZES }],
  ['Gündelik Ceket', 'apparel', 'tesla-apparel', 'jacket', 7900, 'Hafif dolgulu, rüzgâr kesen gündelik ceket.', { Beden: SIZES }],
  ['Pist Ceketi', 'apparel', 'roadster', 'jacket', 8900, 'Roadster esintili, çapraz fermuarlı siyah ceket.', { Beden: SIZES }],
  ['Çocuk Kapüşonlu', 'apparel', 'tesla-apparel', 'hoodie', 1990, 'Esnek ribanalı, yumuşak iç yüzeyli çocuk sweatshirtü.', { Yaş: KID_SIZES }],
  ['Çocuk Pamuklu Tişört', 'apparel', 'roadster', 'tshirt', 790, 'Yumuşak dokulu, düz renk çocuk tişörtü.', { Yaş: KID_SIZES }],
  ['Örme Bere', 'apparel', 'tesla-apparel', 'beanie', 890, 'Çift katlı, kaşındırmayan örme bere.'],
  ['Kavisli Şapka', 'apparel', 'tesla-apparel', 'cap', 990, 'Ayarlanabilir arka bantlı, işlemeli şapka.'],
  ['Günlük Çorap 3\'lü', 'apparel', 'tesla-apparel', 'socks', 590, 'Topuk ve burnu güçlendirilmiş üç çift çorap.', { Numara: ['36-40', '41-45'] }],

  ['Çelik Termos 750 ml', 'lifestyle', 'cybertruck', 'bottle', 1690, 'Çift cidarlı, 12 saat sıcak tutan çelik termos.'],
  ['Seyahat Kupası', 'lifestyle', 'tesla-apparel', 'mug', 1190, 'Sızdırmaz kapaklı, araç bardaklığına uyan kupa.'],
  ['Seramik Kahve Kupası', 'lifestyle', 'model-s', 'mug', 690, 'Mat sırlı, 350 ml seramik kupa.'],
  ['Masaüstü Şarj İstasyonu', 'lifestyle', 'tesla-energy', 'desktopcharger', 1890, 'Telefon kablonuzu saklayan minyatür istasyon.'],
  ['Kablosuz Powerbank 10.000 mAh', 'lifestyle', 'tesla-energy', 'powerbank', 2790, 'Manyetik tutuşlu, hızlı şarj destekli powerbank.'],
  ['Roadster Model Araç 1:18', 'lifestyle', 'roadster', 'toycar', 8900, 'Elde boyanmış, döner tekerli koleksiyon modeli.'],
  ['Model S Çocuk Arabası', 'lifestyle', 'model-s', 'toycar', 24900, 'Işıkları ve kornası çalışan akülü çocuk arabası.'],
  ['Model 3 Model Araç 1:43', 'lifestyle', 'model-3', 'toycar', 1990, 'Vitrin kutulu küçük ölçek model.'],
  ['Hafta Sonu Çantası', 'lifestyle', 'model-x', 'bag', 5900, 'Bagaj ölçülerine göre tasarlanmış 40 litrelik çanta.'],
  ['Sırt Çantası 22 L', 'lifestyle', 'model-y', 'backpack', 4900, 'Dizüstü bölmeli, su itici günlük sırt çantası.'],
  ['Cam Karaf', 'lifestyle', 'tesla-energy', 'decanter', 4250, 'İnce boyunlu, el üfleme cam karaf.'],
  ['Anahtar Kart Bilekliği', 'lifestyle', 'model-3', 'band', 890, 'Spor yaparken aracı açan silikon bileklik.'],
  ['Tasarım Şemsiye', 'lifestyle', 'model-s', 'umbrella', 1590, 'Ters kapanan, rüzgâra dayanıklı şemsiye.'],
  ['Roadster Anahtarlık', 'lifestyle', 'roadster', 'keychain', 650, 'Araç siluetinde döküm metal anahtarlık.'],
  ['Roadster Poster', 'lifestyle', 'roadster', 'poster', 750, 'Mat kâğıda baskı, 50 x 70 cm poster.'],

  ['Kabin Hava Filtresi', 'parts', 'model-3', 'filter', 1750, 'Polen ve kokuyu azaltan aktif karbonlu ikili filtre.'],
  ['HEPA Filtre', 'parts', 'model-y', 'filter', 3900, 'Geniş yüzeyli, yüksek verimli kabin filtresi.'],
  ['Silecek Takımı', 'parts', 'model-y', 'wiper', 1690, 'Kauçuk karışımı yenilenmiş çift silecek.'],
  ['Arka Silecek', 'parts', 'model-x', 'wiper', 790, 'Kolay takılan arka cam sileceği.'],
  ['Aero Jant Kapağı 4\'lü', 'parts', 'model-3', 'wheel', 5200, 'Sürtünmeyi azaltan 18 inç jant kapağı seti.'],
  ['Bijon Kapağı Seti', 'parts', 'model-s', 'lugnut', 990, 'Orta kapak ve sökme aparatıyla bijon kapakları.'],
  ['Boya Rötuş Kalemi', 'parts', 'model-3', 'paint', 1290, 'Küçük çizikler için astar ve vernikli rötuş seti.'],
  ['Lastik Tamir Kiti', 'parts', 'model-y', 'toolkit', 3450, 'Kompresör ve dolgu sıvısıyla acil durum kiti.'],
  ['12V Akü', 'parts', 'model-s', 'battery12', 7900, 'Destek sistemi için bakım gerektirmeyen akü.'],
  ['Anahtar Kart 2\'li', 'parts', 'model-3', 'keycard', 1650, 'Araca tanıtılabilen iki yedek anahtar kart.'],
  ['Uzaktan Kumanda Anahtar', 'parts', 'model-x', 'keyfob', 6900, 'Kapı ve bagaj kontrolü için kumanda.'],

  ['Ev Bataryası 13,5 kWh', 'energy', 'tesla-energy', 'battery', 389000, 'Elektrik kesintisinde evinizi besleyen duvar tipi batarya.', { Montaj: ['Duvar', 'Zemin'] }],
  ['Batarya Genişletme Modülü', 'energy', 'tesla-energy', 'battery', 249000, 'Mevcut ev bataryasına kapasite ekleyen modül.'],
  ['Enerji Yönetim Paneli', 'energy', 'tesla-energy', 'gateway', 58900, 'Şebeke, güneş ve batarya akışını yöneten panel.'],
  ['Güneş Paneli 420 W', 'energy', 'tesla-energy', 'solar', 9800, 'Çerçevesiz görünümlü, yarım hücreli güneş paneli.'],
  ['Güneş Çatı Karosu', 'energy', 'tesla-energy', 'solar', 4200, 'Kiremit görünümlü, temperli cam güneş karosu.'],
  ['Hibrit İnverter 10 kW', 'energy', 'tesla-energy', 'gateway', 84500, 'Dört girişli, sessiz çalışan hibrit inverter.', { Güç: ['5 kW', '10 kW'] }],
  ['Taşınabilir Güneş Paneli', 'energy', 'tesla-energy', 'solar', 16900, 'Katlanabilir, kamp için 200 W güneş paneli.'],
  ['Taşınabilir Güç İstasyonu', 'energy', 'tesla-energy', 'powerbank', 42900, '2 kWh kapasiteli, tekerlekli güç kaynağı.']
]

// Mağazada görünen ad ve fiyat. Adres (slug) ilk addan üretilir; eski bağlantılar ve siparişler bozulmaz.
const LISTING = {
  'Duvar Tipi Şarj Ünitesi': ['Wall Connector', 29670], 'Mobil Şarj Kiti': ['Mobil Konnektör', 11000], 'CCS Hızlı Şarj Adaptörü': ['CCS Combo 2 Adaptörü'],
  'Schuko Priz Başlığı': ['Schuko Adaptör', 2940], 'CEE Kırmızı 16A Başlık': ['Kırmızı Adaptör - 16 A', 2660], 'CEE Mavi 32A Başlık': ['Mavi Adaptör - 16 A/32 A', 2660],
  'Şarj Kablosu Düzenleyici': ['Wall Connector Kablo Düzenleyici'], 'Şarj Ünitesi Ayağı': ['Wall Connector Kaidesi', 26170], 'Mobil Kit Taşıma Çantası': ['Mobil Konnektör Çantası'],
  'Model S Her Mevsim Paspas Seti': ['Model S Dört Mevsim İç Mekan Paspasları', 13300], 'Model S Bagaj Havuzu': ['Model S Dört Mevsim Arka Bagaj Paspası', 8310], 'Model S Cam Tavan Güneşliği': ['Model S Güneşlikler', 5790],
  'Model S Çamurluk Seti': ['Model S Çamurluklar', 2270], 'Model S Ön Bagaj Düzenleyici': ['Model S Bagaj Saklama Kutuları', 4990], 'Model S Kapı Eşiği Koruması': ['Model S Aydınlatmalı Kapı Eşikleri', 14580], 'Model S 21" Kış Jant Seti': ['Model S 21" Kışlık Jant ve Lastik Paketi'],
  'Model 3 Her Mevsim Paspas Seti': ['Model 3 Dört Mevsim İç Mekan Paspasları', 12750], 'Model 3 Bagaj Havuzu': ['Model 3 Dört Mevsim Arka Bagaj Paspası', 8310], 'Model 3 Cam Tavan Güneşliği': ['Model 3 Güneşlikler', 5790],
  'Model 3 Çamurluk Seti': ['Model 3 Çamurluklar', 2270], 'Model 3 Telefon Şarj Yüzeyi': ['Model 3 Kablosuz Telefon Şarjı'], 'Model 3 Konsol Düzenleyici': ['2017-2023 Model 3 ve 2020-2024 Model Y | Orta Konsol Tepsileri', 1600],
  'Model 3 Tavan Taşıyıcı': ['Model 3 Portbagaj', 29000], 'Model 3 Araç Örtüsü': ['Model 3 Araç Örtüsü', 9980], 'Model 3 19" Kış Jant Seti': ['Model 3 19" Kışlık Jant ve Lastik Paketi'],
  'Model X Her Mevsim Paspas Seti': ['Model X Dört Mevsim İç Mekan Paspasları', 14900], 'Model X Evcil Hayvan Örtüsü': ['Model X Evcil Hayvan Örtüsü', 8480], 'Model X Bagaj Havuzu': ['Model X Dört Mevsim Arka Bagaj Paspası', 8310],
  'Model X Cam Güneşliği': ['Model X Güneşlikler', 6930], 'Model X Bisiklet Taşıyıcı': ['Model X Bisiklet Taşıyıcı', 30500], 'Model X Koltuk Arkası Koruma': ['Model X Koltuk Sırtı Kaplaması'],
  'Model Y Her Mevsim Paspas Seti': ['Model Y Dört Mevsim İç Mekan Paspasları', 13300], 'Model Y Bagaj Havuzu': ['Model Y Dört Mevsim Arka Bagaj Paspası', 8310], 'Model Y Cam Tavan Güneşliği': ['Model Y Güneşlikler', 5790],
  'Model Y Tavan Taşıyıcı': ['Model Y Portbagaj', 29000], 'Model Y Evcil Hayvan Örtüsü': ['Model S/3/Y Evcil Hayvan Örtüsü', 8480], 'Model Y Çamurluk Seti': ['Model Y Çamurluklar', 2270],
  'Model Y Yan Bölme Kutusu': ['Model Y Bagaj Saklama Kutuları', 4990], 'Model Y 20" Jant Seti': ['Model Y 20" Jant ve Lastik Paketi'], 'Model Y Şişme Yatak': ['Model Y Şişme Yatak', 12990],
  'Kabin Hava Filtresi': ['Model 3/Y Hava Filtresi', 1440], 'HEPA Filtre': ['Model Y HEPA Filtresi'], 'Silecek Takımı': ['Model Y Silecek Lastiği', 1350], 'Arka Silecek': ['Model X Arka Silecek Lastiği'],
  "Aero Jant Kapağı 4'lü": ['Model 3 Jant Kapağı Kiti', 5260], 'Bijon Kapağı Seti': ['Jant Kilitleri', 2940], 'Boya Rötuş Kalemi': ['Boya Rötuş Kiti'], 'Lastik Tamir Kiti': ['Yol Yardımı Güvenlik Kiti', 3880],
  "Anahtar Kart 2'li": ['Anahtar Kartı', 1850], 'Uzaktan Kumanda Anahtar': ['Model X Kumanda Anahtarlık', 9690],
  'Ev Bataryası 13,5 kWh': ['Powerwall 3'], 'Batarya Genişletme Modülü': ['Powerwall 3 Genişletme'], 'Enerji Yönetim Paneli': ['Gateway']
}

// Kategori sayfasındaki alt bölümler: [başlık, ürün tipleri]. Sıra sayfadaki sıradır.
const vehicleSections = [
  ['Yer Paspasları', ['mat', 'liner']], ['İç Mekan', ['sunshade', 'organizer', 'phonepad', 'screen', 'sill', 'petliner', 'bed']],
  ['Dış', ['cover', 'flap', 'rack', 'spoiler', 'hitch', 'tent', 'lightbar', 'cooler']], ['Jantlar ve Lastikler', ['wheel']], ['Koleksiyon', ['toycar']]
]
const SECTIONS = {
  charging: [['Şarj aletleri', ['charger', 'cable']], ['Adaptörler', ['adapter']], ['Parçalar', ['organizer', 'pedestal', 'bag']]],
  apparel: [['Üst Giyim', ['hoodie', 'tshirt', 'longsleeve']], ['Ceketler', ['jacket']], ['Aksesuarlar', ['beanie', 'cap', 'socks']]],
  lifestyle: [['Bardak ve Termoslar', ['bottle', 'mug', 'decanter']], ['Model Araçlar', ['toycar']], ['Çantalar', ['bag', 'backpack']], ['Teknoloji', ['desktopcharger', 'powerbank', 'band']], ['Aksesuarlar', ['umbrella', 'keychain', 'poster']]],
  parts: [['Parçalar', ['filter', 'wiper', 'battery12', 'paint', 'toolkit']], ['Jantlar ve Lastikler', ['wheel', 'lugnut']], ['Anahtarlar', ['keycard', 'keyfob']]],
  energy: [['Batarya', ['battery', 'gateway', 'powerbank']], ['Güneş Enerjisi', ['solar']]]
}
const sectionsOf = categoryId => SECTIONS[categoryId] ?? vehicleSections
// Sıra, mağaza sayfasındaki "En Çok Satanlar" sırasıdır.
const BESTSELLERS = ['Şarj Ünitesi Ayağı', 'Model 3 Konsol Düzenleyici', 'Model Y Evcil Hayvan Örtüsü', 'Model S Kapı Eşiği Koruması', 'Duvar Tipi Şarj Ünitesi', 'Model Y Tavan Taşıyıcı', 'Model Y Şişme Yatak', 'Model X Cam Güneşliği', 'Cybertruck Kasa Çadırı', 'Klasik Kapüşonlu', 'Çelik Termos 750 ml', 'Kabin Hava Filtresi', 'Ev Bataryası 13,5 kWh']

const COLOR_NAMES = {
  black: 'Siyah', white: 'Beyaz', graphite: 'Grafit', silver: 'Gümüş', red: 'Kırmızı',
  blue: 'Mavi', sand: 'Kum', glass: 'Şeffaf', green: 'Yeşil', brown: 'Kahverengi', orange: 'Turuncu'
}
const WARRANTY = { charging: '4 yıl', energy: '10 yıl', parts: '2 yıl', apparel: '30 gün değişim', lifestyle: '2 yıl' }
const MATERIAL = { apparel: '%100 pamuk karışımı', energy: 'Alüminyum gövde', charging: 'UV dayanımlı polimer', lifestyle: 'Karışık malzeme', parts: 'OEM eşdeğeri' }

const products = rows.map(([name, categoryId, collectionId, art, basePrice, description, extra], index) => {
  const slug = slugify(name)
  const [title, price] = [LISTING[name]?.[0] ?? name, LISTING[name]?.[1] ?? basePrice]
  const id = `p${String(index + 1).padStart(3, '0')}`
  const photo = photos[id]
  const colors = Object.keys(photo.colors)
  const r = hash(slug)
  const stockCount = r < 0.08 && !BESTSELLERS.includes(name) ? 0 : Math.round(3 + hash(slug + 's') * 140)
  const discounted = hash(slug + 'd') < 0.2
  const day = Math.floor(hash(slug + 't') * 700)
  const createdAt = new Date(Date.UTC(2025, 0, 1 + day, 9)).toISOString()
  const options = []
  if (colors.length > 1) options.push({ name: 'Renk', values: colors.map(c => COLOR_NAMES[c]) })
  for (const [name, values] of Object.entries(extra ?? {})) options.push({ name, values })
  return {
    id,
    title,
    slug,
    description,
    price,
    ...(discounted ? { originalPrice: Math.round((price * (1.12 + hash(slug + 'o') * 0.2)) / 10) * 10 } : {}),
    currency: 'TRY',
    images: [...new Set([...Object.values(photo.colors), ...photo.extra])].map(file => `/images/products/${file}`),
    categoryId,
    collectionId,
    section: sectionsOf(categoryId).find(([, arts]) => arts.includes(art))[0],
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
    isFeatured: BESTSELLERS.includes(name),
    ...(BESTSELLERS.includes(name) ? { featuredRank: BESTSELLERS.indexOf(name) + 1 } : {}),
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
    const [rating, title, comment] = REVIEWS[(Math.floor(hash(product.slug + 'r') * REVIEWS.length) + i * 3) % REVIEWS.length]
    // Aynı ürüne aynı kişi veya aynı metin iki kez düşmesin diye sabit adımla ilerlenir.
    const who = (Math.floor(hash(product.slug + 'n') * NAMES.length) + i * 3) % NAMES.length
    reviews.push({
      id: `r-${product.id}-${i + 1}`,
      productId: product.id,
      userId: `sample-${who + 1}`,
      userName: NAMES[who],
      rating,
      title,
      comment,
      verifiedPurchase: hash(`${i}v${product.slug}`) < 0.7,
      createdAt: new Date(Date.UTC(2026, 0, 1 + Math.floor(hash(`${i}c${product.slug}`) * 340), 12)).toISOString()
    })
  }
  const own = reviews.filter(r => r.productId === product.id)
  product.reviewCount = own.length
  product.rating = Math.round((own.reduce((s, r) => s + r.rating, 0) / own.length) * 10) / 10
}

const categories = categoryRows.map(([id, name, description, art, featured]) => ({
  id, name, slug: id, description,
  image: `/images/categories/${id}.webp`,
  icon: art,
  sections: sectionsOf(id).map(([title]) => title).filter(title => products.some(p => p.categoryId === id && p.section === title)),
  productCount: products.filter(p => p.categoryId === id).length,
  featured
}))
const collections = collectionRows.map(([id, name, description]) => ({
  id, name, slug: id, description,
  bannerImage: `/images/collections/${id}.webp`,
  productCount: products.filter(p => p.collectionId === id).length,
  featured: ['model-3', 'model-y', 'cybertruck', 'tesla-energy'].includes(id)
}))

const campaigns = [
  { id: 'kis-hazirligi', title: 'Kış Hazırlığı', slug: 'kis-hazirligi', description: 'Model Y aksesuarlarında sepette %15 indirim.', discountType: 'percentage', discountValue: 15, code: 'KIS15', categoryId: 'model-y-accessories', startDate: '2026-11-15T00:00:00Z', endDate: '2027-12-31T23:59:59Z', bannerImage: '/images/campaigns/kis-hazirligi.webp' },
  { id: 'gardirop', title: 'Gardırop Yenileme', slug: 'gardirop', description: 'Giyim ürünlerinde sepette %20 indirim.', discountType: 'percentage', discountValue: 20, code: 'GIYIM20', categoryId: 'apparel', startDate: '2026-12-01T00:00:00Z', endDate: '2027-12-31T23:59:59Z', bannerImage: '/images/campaigns/gardirop.webp' },
  { id: 'evde-sarj', title: 'Evde Şarj Günleri', slug: 'evde-sarj', description: 'Şarj ürünlerinde 15.000 TL üzeri alışverişe 1.500 TL indirim.', discountType: 'fixed', discountValue: 1500, code: 'SARJ1500', minSpend: 15000, categoryId: 'charging', startDate: '2026-12-01T00:00:00Z', endDate: '2027-12-31T23:59:59Z', bannerImage: '/images/campaigns/evde-sarj.webp' },
  { id: 'hosgeldin', title: 'Hoş Geldin İndirimi', slug: 'hosgeldin', description: '2.000 TL üzeri ilk siparişinizde 250 TL indirim.', discountType: 'fixed', discountValue: 250, code: 'MERHABA250', minSpend: 2000, startDate: '2026-01-01T00:00:00Z', endDate: '2027-12-31T23:59:59Z', bannerImage: '/images/campaigns/hosgeldin.webp' },
  { id: 'yaz-2026', title: 'Yaz Yolculuğu', slug: 'yaz-2026', description: 'Yaşam tarzı ürünlerinde %10 indirim. Bu kampanya sona erdi.', discountType: 'percentage', discountValue: 10, code: 'YAZ10', categoryId: 'lifestyle', startDate: '2026-06-01T00:00:00Z', endDate: '2026-08-31T23:59:59Z', bannerImage: '/images/campaigns/yaz-2026.webp' }
]

const shopBand = (id, title, link, image, order) => ({ id, title, ctaText: 'Şimdi Satın Al', ctaLink: link, imageUrl: image, mobileImageUrl: image.replace('.webp', '-mobile.webp'), position: 'promo', order, isActive: true })
const banners = [
  { id: 'shop-wall-connector', title: 'Wall Connector', subtitle: 'Evde şarj etmenin en hızlı yolu', ctaText: 'Şimdi Satın Al', ctaLink: '/product/duvar-tipi-sarj-unitesi', imageUrl: '/images/hero-shop.webp', mobileImageUrl: '/images/hero-shop-mobile.webp', position: 'hero', order: 1, isActive: true },
  { id: 'shop-portbagaj', title: 'Model Y Portbagaj', ctaText: 'Şimdi Satın Al', ctaLink: '/product/model-y-tavan-tasiyici', imageUrl: '/images/shop/portbagaj.webp', mobileImageUrl: '/images/shop/portbagaj-mobile.webp', position: 'hero', order: 2, isActive: true },
  shopBand('shop-model-y', 'Model Y Aksesuarları', '/category/model-y-accessories', '/images/shop/model-y.webp', 1),
  shopBand('shop-model-3', 'Model 3 Aksesuarları', '/category/model-3-accessories', '/images/shop/model-3.webp', 2),
  shopBand('shop-model-s', 'Model S Aksesuarları', '/category/model-s-accessories', '/images/shop/model-s.webp', 3),
  shopBand('shop-model-x', 'Model X Aksesuarları', '/category/model-x-accessories', '/images/shop/model-x.webp', 4),
  shopBand('shop-sarj', 'Şarj', '/category/charging', '/images/shop/charging.webp', 5)
]

const spec = (name, value) => ({ name, value })
const vehicles = [
  { id: 'model-y', name: 'Model Y', kind: 'vehicle', body: 'suv', tagline: 'Elektrikli Orta Boyutlu SUV', description: 'Beş yetişkine rahat alan, geniş bagaj ve günlük kullanıma uygun menzil sunan orta boy SUV.', basePrice: 3229332, colors: ['white', 'black', 'red', 'graphite', 'silver'], specs: [spec('Menzil (WLTP)', '534 km'), spec('Koltuklar', '5'), spec('Bagaj Alanı', '2.118 L'), spec('0-100 km/s', '7,8 sn'), spec('Azami Hız', '201 km/s'), spec('Sürüş', 'Arkadan Çekiş')] },
  { id: 'model-3', name: 'Model 3', kind: 'vehicle', body: 'sedan', tagline: 'Spor Sedan', description: 'Düşük sürtünmeli gövdesi ve sade kabiniyle verimliliği öne çıkaran sedan.', basePrice: 2190000, colors: ['white', 'black', 'blue', 'red'], specs: [spec('Menzil (WLTP)', '572 km'), spec('0-100 km/s', '6,2 sn'), spec('Bagaj Alanı', '682 L'), spec('Azami Hız', '201 km/s'), spec('Koltuklar', '5'), spec('Sürüş', 'Arkadan Çekiş')] },
  { id: 'model-s', name: 'Model S', kind: 'vehicle', body: 'sedan', tagline: 'Lüks Elektrikli Sedan', description: 'Uzun menzil, yüksek performans ve ferah bir kabini birleştiren büyük sedan.', basePrice: 5490000, colors: ['white', 'blue', 'red'], specs: [spec('Menzil (WLTP)', '744 km'), spec('0-100 km/s', '3,2 sn'), spec('Azami Hız', '250 km/s'), spec('Koltuklar', '5'), spec('Bagaj Alanı', '799 L'), spec('Sürüş', 'Dört Çeker')] },
  { id: 'model-x', name: 'Model X', kind: 'vehicle', body: 'suv', tagline: 'Lüks Elektrikli SUV', description: 'Yedi kişiye kadar koltuk düzeni ve yüksek çekme kapasitesi sunan büyük SUV.', basePrice: 5990000, colors: ['white', 'black', 'blue', 'silver', 'red'], specs: [spec('Menzil (WLTP)', '649 km'), spec('0-100 km/s', '3,9 sn'), spec('Azami Hız', '250 km/s'), spec('Koltuklar', '5-7'), spec('Bagaj Alanı', '2.675 L'), spec('Sürüş', 'Dört Çeker')] },
  { id: 'cybertruck', name: 'Cybertruck', kind: 'vehicle', body: 'truck', tagline: 'Elektrikli Pikap', description: 'Geniş kasası ve yüksek şasisiyle iş ve macera için tasarlanmış pikap.', basePrice: 6490000, colors: ['silver', 'black'], specs: [spec('Menzil (WLTP)', '547 km'), spec('0-100 km/s', '4,3 sn'), spec('Azami Hız', '180 km/s'), spec('Koltuklar', '5'), spec('Sürüş', 'Dört Çeker'), spec('Çekme', '4.990 kg')] },
  { id: 'roadster', name: 'Roadster', kind: 'vehicle', body: 'roadster', tagline: 'Elektrikli Spor Araç', description: 'Çıkarılabilir cam tavanlı, dört koltuklu elektrikli spor otomobil konsepti.', basePrice: 9900000, colors: ['red', 'white', 'graphite'], specs: [spec('Menzil (WLTP)', '1.000 km (hedef)'), spec('0-100 km/s', '2,1 sn (hedef)'), spec('Azami Hız', '400 km/s (hedef)'), spec('Koltuklar', '4')] },
  { id: 'powerwall', name: 'Powerwall', kind: 'energy', body: 'battery', tagline: 'Evde Batarya Depolama', description: 'Güneşten veya şebekeden gelen enerjiyi depolayan, kesintide otomatik devreye giren ev bataryası.', basePrice: 389000, colors: ['white'], specs: [spec('Enerji Kapasitesi', '13,5 kWh'), spec('Şebekeye Bağlı Güç', '11,04 kW'), spec('İnvertör', 'Yerleşik, güneş paneli girişli')] },
  { id: 'megapack', name: 'Megapack', kind: 'energy', body: 'battery', tagline: 'Şebeke ölçeğinde depolama', description: 'Santral ve işletmeler için konteyner tipi enerji depolama çözümü.', basePrice: 0, colors: ['white'], specs: [spec('Kapasite', '3,9 MWh'), spec('Güç', '1,9 MW'), spec('Kurulum', 'Hazır modül'), spec('Kullanım', 'Ticari')] }
].map(v => ({ ...v, slug: v.id, image: v.kind === 'vehicle' ? `/images/vehicles/${v.id}-${v.colors[0]}.webp` : `/images/vehicles/${v.id}.webp`, sceneImage: `/images/scenes/${v.id}.webp` }))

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
  { id: 'izmir-hizli', name: 'İzmir Hızlı Şarj', city: 'İzmir', district: 'Bornova', type: 'charger', address: 'Bornova/İzmir', hours: '7/24 açık', lat: 38.4662, lng: 27.2192 },
  // Trip Planner'ın uzun yolda mola önerebilmesi için: [il kodu, il, ilçe, enlem, boylam]
  ...[
    ['eskisehir', 'Eskişehir', 'Tepebaşı', 39.79, 30.49],
    ['bursa', 'Bursa', 'Nilüfer', 40.225, 28.9],
    ['afyon', 'Afyonkarahisar', 'Merkez', 38.77, 30.53],
    ['konya', 'Konya', 'Selçuklu', 37.95, 32.5],
    ['antalya', 'Antalya', 'Kepez', 36.95, 30.68],
    ['adana', 'Adana', 'Seyhan', 37, 35.28],
    ['edirne', 'Edirne', 'Merkez', 41.66, 26.59],
    ['samsun', 'Samsun', 'Atakum', 41.31, 36.27],
    ['mugla', 'Muğla', 'Menteşe', 37.21, 28.36],
    ['aksaray', 'Aksaray', 'Merkez', 38.36, 34.02],
    ['corum', 'Çorum', 'Merkez', 40.54, 34.93],
    ['gaziantep', 'Gaziantep', 'Şehitkamil', 37.1, 37.35]
  ].map(([id, city, district, lat, lng]) => ({ id: `${id}-hizli`, name: `${city} Hızlı Şarj`, city, district, type: 'charger', address: `${district}/${city}`, hours: '7/24 açık', lat, lng }))
]

// Kaporta atölyeleri ve kurulum uzmanları: ad ve adresler uydurmadır, gerçek işletme değildir.
const partners = [
  ['kaporta-istanbul-avrupa', 'Tesla Kaporta Merkezi Avrupa', 'body-center', 'İstanbul', 'Kağıthane', 'Örnek Sanayi Sitesi A Blok', ['Kaporta', 'Boya', 'Yapısal onarım'], 41.083, 28.976],
  ['kaporta-ankara', 'Tesla Kaporta Merkezi Ankara', 'body-center', 'Ankara', 'Yenimahalle', 'Örnek Sanayi Sitesi 12', ['Kaporta', 'Boya', 'Yapısal onarım'], 39.968, 32.78],
  ['mavi-oto', 'Mavi Oto Kaporta', 'body-shop', 'İstanbul', 'Ataşehir', 'Örnek Cd. No 14', ['Kaporta', 'Boya'], 40.985, 29.12],
  ['ege-govde', 'Ege Gövde Onarım', 'body-shop', 'İzmir', 'Bornova', 'Örnek Sk. No 8', ['Kaporta', 'Boya', 'Cam'], 38.455, 27.21],
  ['akdeniz-boya', 'Akdeniz Oto Boya', 'body-shop', 'Antalya', 'Kepez', 'Örnek Sanayi Sitesi 45', ['Boya', 'Göçük düzeltme'], 36.93, 30.7],
  ['uludag-kaporta', 'Uludağ Kaporta', 'body-shop', 'Bursa', 'Nilüfer', 'Örnek Bulvarı No 21', ['Kaporta', 'Göçük düzeltme'], 40.215, 28.95],
  ['volt-kurulum', 'Volt Kurulum', 'installer', 'İstanbul', 'Kadıköy', 'Örnek Sk. No 3', ['Wall Connector', 'Powerwall'], 40.99, 29.03],
  ['anadolu-elektrik', 'Anadolu Enerji Kurulum', 'installer', 'Ankara', 'Çankaya', 'Örnek Cd. No 57', ['Wall Connector', 'Powerwall'], 39.9, 32.86],
  ['korfez-elektrik', 'Körfez Elektrik', 'installer', 'İzmir', 'Karşıyaka', 'Örnek Sk. No 19', ['Wall Connector'], 38.46, 27.11],
  ['toros-enerji', 'Toros Enerji', 'installer', 'Antalya', 'Muratpaşa', 'Örnek Cd. No 6', ['Wall Connector', 'Powerwall'], 36.89, 30.71]
].map(([id, name, kind, city, district, street, services, lat, lng]) => ({ id, name, kind, city, district, address: `${street}, ${district}/${city}`, services, lat, lng }))

const files = { products, categories, collections, reviews, campaigns, banners, vehicles, locations, partners }
for (const [name, data] of Object.entries(files)) {
  writeFileSync(join(outDir, `${name}.json`), JSON.stringify(data, null, 2) + '\n')
  console.log(`${name}.json: ${data.length} kayıt`)
}
if (new Set(products.map(p => p.slug)).size !== products.length) throw new Error('Tekrarlanan ürün slug değeri var')
