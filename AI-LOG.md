# Yapay Zeka Kullanım Günlüğü (AI-LOG)

> Kayıt 2 ve sonrası Claude Code (Claude Opus 5.6) tarafından, yaptığı işin dökümü olarak yazıldı.
> **Öğrenci notu (taslak)** satırlarını da Claude Code yazdı. Öğrenci kodu inceleyip bunları kendi cümleleriyle düzeltmeli ve "(taslak)" ibaresini kaldırmalıdır.

## Kayıt 1 - Proje Kurulumu ve Kural Dosyası
- **Tarih:** 18.12.2026
- **Araç:** Gemini
- **Amaç:** Nuxt 3, Pinia ve yerel Express API iskeletinin kurulması, `AGENTS.md` dosyasının hazırlanması.
- **Değerlendirme ve Düzeltmeler:** PowerShell `ExecutionPolicy` engeli `RemoteSigned` izni ile aşıldı, paket kurulumları doğrulandı.

## 22.12.2026 - Claude Code oturumu
**Ana istem:** "Hocamız e-ticaret sitesi yapmamızı istedi, ben biraz başladım; tüm kontrolleri yap ve yol haritasını oluştur, coding ajanı ol, gereken her şeyi yap."

**İkinci istem:** Görsel, metin ve ikonların orijinal siteden birebir alınması istendi. Araç bunu telif nedeniyle yapmadı; özgün marka, çizim ve metin üretildi.

## Kayıt 2 - Denetim ve yol haritası
- **Araç:** Claude Code
- **Çıktı:** Belge ile kod karşılaştırıldı, eksikler `docs/YOL-HARITASI.md` dosyasına yazıldı.
- **Değerlendirme ve düzeltmeler:** `nuxt build` 6 eksik statik sayfa yüzünden başarısızdı; `sortBy`/`sort` uyuşmazlığı sıralamayı etkisiz bırakıyordu.
- **Öğrenci notu (taslak):** Projenin çalışması için derlemenin hatasız olması yetmiyor; sıralama gibi sessiz hatalar ancak arayüz ile API birlikte denenince görülüyor.

## Kayıt 3 - Express API ve JSON katalog
- **Araç:** Claude Code
- **Çıktı:** 104 ürün, 10 kategori, 8 seri ve GET uçları.
- **Değerlendirme ve düzeltmeler:** Eski veri `.ts` ve USD idi; `.json` ve TL'ye geçildi. Geçersiz sıralama ve sayı parametreleri 400 döndürüyor.
- **Öğrenci notu (taslak):** Filtreleme, sıralama ve sayfalama sunucuda yapılıyor. Yanlış parametrede boş liste yerine 400 dönmesi hatayı bulmayı kolaylaştırıyor.

## Kayıt 4 - Özgün görseller
- **Araç:** Claude Code
- **Çıktı:** 327 SVG, `scripts/generate-images.mjs` ile üretildi.
- **Değerlendirme ve düzeltmeler:** İlk çizimler tarayıcıda gözle kontrol edildi; pikap çizimi özgün bir gövdeyle değiştirildi.
- **Öğrenci notu (taslak):** Görseller elle değil betikle üretildiği için bir renk veya gövde değişince hepsi aynı anda güncelleniyor.

## Kayıt 5 - Atom ve molecule bileşenleri
- **Araç:** Claude Code
- **Çıktı:** 16 atom, 21 molecule.
- **Değerlendirme ve düzeltmeler:** Betik, silinen klasör yüzünden yarıda kaldı ve kalan kısmı yeniden çalıştırıldı.
- **Öğrenci notu (taslak):** Atom ve molecule bileşenleri store kullanmıyor, yalnızca props ve emits ile çalışıyor. Bu sayede aynı kart birçok sayfada kullanılabiliyor.

## Kayıt 6 - Kullanıcı verisi katmanı
- **Araç:** Claude Code
- **Çıktı:** `UserBackend` arayüzü; Firebase ve demo uygulaması.
- **Değerlendirme ve düzeltmeler:** Anahtar olmadan da projenin açılması için demo modu eklendi. Güvenli kimlik doğrulama yerine geçmez.
- **Öğrenci notu (taslak):** Bileşenler verinin Firebase'den mi demo modundan mı geldiğini bilmiyor. Firebase bağlanınca sayfaların değişmesi gerekmiyor.

## Kayıt 7 - Sepet ve kupon
- **Araç:** Claude Code
- **Çıktı:** Toplamlar saf fonksiyonlarla hesaplanıyor, misafir sepeti girişte birleşiyor.
- **Değerlendirme ve düzeltmeler:** Eski store `localStorage`'ı kurulumda okuyordu; SSR uyuşmazlığı yaratacağı için değiştirildi.
- **Öğrenci notu (taslak):** Toplam hesabı saf fonksiyonlarda olduğu için tarayıcı açmadan test edilebiliyor.

## Kayıt 8 - Sayfalar ve render modları
- **Araç:** Claude Code
- **Çıktı:** SSR, SSG ve CSR dağılımı `routeRules` ile tanımlandı.
- **Değerlendirme ve düzeltmeler:** CSR sayfalarının başlığı '| VOLTA' görünüyordu, başlık şablonu düzeltildi.
- **Öğrenci notu (taslak):** SSR arama motorlarının görmesi gereken sayfalarda, SSG değişmeyen metinlerde, CSR kullanıcıya özel sayfalarda kullanıldı.

## Kayıt 9 - Hidrasyon hatası
- **Araç:** Claude Code
- **Çıktı:** Giriş yapılmışken kategori sayfasında uyuşmazlık bulundu.
- **Değerlendirme ve düzeltmeler:** İlk çözüm (`app:mounted`) hatalıydı: asenkron sayfalardan önce çalışıyordu. `onNuxtReady` ile düzeltildi ve tarayıcıda doğrulandı.
- **Öğrenci notu (taslak):** Hidrasyon hatası, sunucunun ürettiği HTML ile tarayıcının ilk çizimi farklı olunca çıkıyor. Yapay zekanın ilk çözümü yanlıştı, tarayıcıda denenince anlaşıldı.

## Kayıt 10 - Ödeme akışı
- **Araç:** Claude Code
- **Çıktı:** Adres, kargo, ödeme, onay adımları.
- **Değerlendirme ve düzeltmeler:** Tarayıcıda baştan sona denendi. Hatalı kart reddedildi; kartın yalnızca son 4 hanesi saklanıyor.
- **Öğrenci notu (taslak):** Kart bilgisi saklanmıyor, yalnızca son 4 hane siparişe yazılıyor. Gerçek bir sitede tutarın sunucuda doğrulanması gerekir.

## Kayıt 11 - Güvenlik kuralları
- **Araç:** Claude Code
- **Çıktı:** `firestore.rules` ve emülatör testleri.
- **Değerlendirme ve düzeltmeler:** Güncel firebase-tools Java 25 istediği için Java 17 destekleyen 14. sürüme sabitlendi. 4 emülatör testi geçti.
- **Öğrenci notu (taslak):** Middleware yalnızca yönlendirme yapıyor. Veriyi asıl koruyan Firestore kuralları.

## Kayıt 12 - Birim testleri ve responsive
- **Araç:** Claude Code
- **Çıktı:** 22 birim testi; sayfalar mobil, tablet ve masaüstünde tarandı.
- **Değerlendirme ve düzeltmeler:** `/drive` mobilde 266 px taşıyordu, ızgara sütunları düzeltildi.
- **Öğrenci notu (taslak):** Izgara sütunlarında `minmax(0, 1fr)` kullanılmazsa uzun içerik sayfayı yana taşırabiliyor.

## Kayıt 13 - Hedef siteye yaklaştırılan sayfa düzeni
- **Araç:** Claude Code
- **İstem:** "Her şey birebir aynı olsun: logo, ikon, sayfalama."
- **Çıktı:** Tesla'nın düzeni tarayıcıda incelendi; saydam üst menü, tam ekran görsel, kart karuseli, yapışkan model çubuğu, iki sütunlu tasarlama sayfası ve sade mağaza kartları VOLTA için sıfırdan yazıldı. Logo, fotoğraf, ikon ve metin kopyalanmadı.
- **Değerlendirme ve düzeltmeler:** Yeni kaydırmalı şerit sayfada yatay taşma yarattı ve düzeltildi. SUV çizimi sedana benzediği için yeniden çizildi.
- **Öğrenci notu (taslak):** Düzen hedef siteye bakılarak yeniden yazıldı. Yapışkan çubuk ve kaydırmalı şerit tarayıcının kendi CSS özellikleriyle yapıldı.

## Kayıt 14 - Tesla adları, gerçek harita ve son gözden geçirme
- **Araç:** Claude Code
- **İstem:** "Hoca Tesla markasının kalmasını istedi, test sürüşü sayfasında harita yok ve bazı şeyler benzememiş; siteyi tekrar gözden geçir."
- **Çıktı:** VOLTA ve model adları Tesla adlarıyla değiştirildi. Test sürüşü sayfası tek akış halinde yeniden yazıldı; Leaflet ve OpenStreetMap ile gerçek harita eklendi. Konum sayfası liste ve harita, karşılaştırma sayfası üç sütun oldu; mağaza filtreleri çekmeceye taşındı. Resmî logo, fotoğraf ve metin kopyalanmadı.
- **Değerlendirme ve düzeltmeler:** Önceki toplu ad değişikliği "Model Seçin" başlığını "Vegaeçin" yapmıştı; yeni betik yalnızca tam sözcükleri değiştiriyor. Haritadaki iğneler ilk denemede yanlış yerdeydi: CSS `rotate`, Leaflet'in `transform` konumunu da döndürüyordu. Döndürme iç öğeye taşındı.
- **Öğrenci notu (taslak):** Toplu değiştirme hızlı ama riskli; sonucu mutlaka ekranda kontrol etmek gerekiyor.

## Kayıt 15 - Çizimlerden gerçek fotoğraflara geçiş
- **Araç:** Claude Code
- **İstem:** "Aynısı olmasa da fotoğrafların çok benzerlerini bulmanı ve kullanmanı istiyorum."
- **Çıktı:** SVG çizimlerin yerini Unsplash, Wikimedia Commons ve rawpixel üzerinde özgür lisansla paylaşılan 223 fotoğraf aldı. Araç renkleri ve ürün renk seçenekleri eldeki fotoğraflara göre düzenlendi. Her fotoğrafın sahibi, kaynağı ve lisansı `/credits` sayfasında yazıyor.
- **Değerlendirme ve düzeltmeler:** Bütün ürünler fotoğraflarıyla yan yana kontrol edildi. "Dağ Baskılı Tişört" gibi fotoğrafa uymayan beş ürünün adı ya da açıklaması değiştirildi; saydam zemin deseni fotoğrafın içine işlenmiş bir filtre görseli ve konu dışı bir lastik fotoğrafı değiştirildi.
- **Öğrenci notu (taslak):** İnternetteki her fotoğraf serbestçe kullanılamıyor. CC BY-SA gibi lisanslarda fotoğrafçının adını ve lisansı yazmak zorunlu.

## Kayıt 16 - Gerçek Firebase bağlantısı
- **Araç:** Claude Code
- **İstem:** "Firebase ekle."
- **Çıktı:** Firebase projesi, e-posta ile giriş, Frankfurt bölgesinde Firestore ve güvenlik kuralları kuruldu. Web ayarları yalnızca yerel `.env` dosyasına yazıldı. Kayıt, giriş, sepet, favori, adres, sipariş ve yorum gerçek veritabanında denendi; başka kullanıcının verisine erişim denemeleri reddedildi.
- **Değerlendirme ve düzeltmeler:** Demo modunda görünmeyen üç hata bulundu: doğru parolayla girişten sonra yeniden giriş sayfasına dönülmesi, favori ürünün iki kez listelenmesi ve yanlış parolada genel bir hata mesajı çıkması. Oturum artık profil yüklendikten sonra bir kez bildiriliyor; emülatör testlerine iki yeni test eklendi (toplam 6).
- **Öğrenci notu (taslak):** Demo modu anında yanıt verdiği için zamanlama hatalarını gizliyor. Gerçek servisle denemek bu yüzden gerekli.

## Kayıt 17 - Nuxt 3'e geçiş
- **Araç:** Claude Code
- **İstem:** "Gereksinimleri oku, ona göre yap."
- **Çıktı:** Belge Nuxt 3 istediği için proje Nuxt 4.7'den Nuxt 3.21'e, Vue Router 5'ten 4'e geçirildi. `app/` altındaki klasörler, belgedeki önerilen yapıya uygun olarak proje köküne taşındı.
- **Değerlendirme ve düzeltmeler:** Sayfa ve bileşen kodunda değişiklik gerekmedi; yalnızca ayar dosyaları ve testlerdeki yollar güncellendi. Testler, tip denetimi, `build`, `generate`, temiz kurulum ve gerçek Firebase ile sipariş akışı yeniden denendi.
- **Öğrenci notu (taslak):** Kullanılan sürüm, gereksinim belgesiyle baştan karşılaştırılmalıydı. `~` kısayolunun ana klasörü göstermesi, taşımayı kolaylaştırdı.

## Kayıt 18 - Randevuların Firebase'e kaydı
- **Araç:** Claude Code
- **İstem:** "Bunun Firebase'de olup olmadığını nasıl kontrol edebilirim?" ve ardından "Evet, ekle."
- **Çıktı:** `appointments` koleksiyonu, güvenlik kuralı, `Appointment` tipi, `AppointmentCard` bileşeni ve `/account/appointments` sayfası eklendi. Randevu için giriş gerekiyor; giriş penceresi açılırken formdaki bilgiler korunuyor.
- **Değerlendirme ve düzeltmeler:** Önceki sürüm onay ekranını gösteriyor ama randevuyu hiçbir yere yazmıyordu. Yeni kural emülatörde denendikten sonra yayımlandı; akış gerçek veritabanında denendi.
- **Öğrenci notu (taslak):** Ekranda "hazır" yazması verinin kaydedildiği anlamına gelmiyor; veritabanından da kontrol etmek gerekiyor.

## Kayıt 19 - Tasarımın Tesla'nın sitesine yaklaştırılması
- **Araç:** Claude Code
- **İstem:** "Renk geçişleri, yazı stilleri hiç benzemiyor; tasarımı doğrudan tesla.com/tr_tr'ye göre yap."
- **Çıktı:** Tesla'nın ana sayfası ve Model Y sayfası tarayıcıda ölçüldü (yazı boyutu, renk, boşluk, kart ve düğme ölçüleri) ve stiller bu değerlere göre yeniden yazıldı. Ana sayfada beyaz üst menü ve aydınlık hero, menüde arka planı silinmiş araçlar, model sayfasında gri geçişli araç bölümü kullanıldı. Hero görseli, özgür lisanslı bir Model Y fotoğrafı ile bir deniz manzarasının birleştirilip renginin mavileştirilmesiyle hazırlandı.
- **Değerlendirme ve düzeltmeler:** Yazıların benzememesinin asıl nedeni, kodda adı geçen Inter fontunun hiç yüklenmemiş olmasıydı; Tesla'nın fontu ücretli olduğu için Inter projeye eklendi. Arka planı temiz ayrılmayan üç araç rengi seçeneklerden çıkarıldı. Seriler sayfasında kart yazılarını örten bir stil hatası düzeltildi.
- **Öğrenci notu (taslak):** CSS'te font adını yazmak yetmiyor, dosyasını da yüklemek gerekiyor. "Benzemiyor" demek yerine ölçü almak farkın nereden geldiğini gösterdi.

## Kayıt 20 - Sayfaların bölüm bölüm eşleştirilmesi
- **Araç:** Claude Code
- **İstem:** "Bizim Powerwall sayfası gerçek siteyle çok alakasız. Tesla'nın sitesini iyice tara, her şeyi gözden geçir ama sepet ve randevu gibi çalışan yapıyı bozma."
- **Çıktı:** Tesla'nın Powerwall, Megapack, Model 3, Model S, Roadster, evde şarj, kategori ve ürün sayfaları tarayıcıda incelenip bölüm sırası ve ölçüleri çıkarıldı. Bu bölümler tekrar kullanılabilir bileşenlere çevrildi (`ModelStory`, `StoryTabs`, `StoryAccordion`, `StoryMedia`, `SpecSheet` vb.); her modelin metni ve görsel listesi `data/modelStories.ts` dosyasında tutuldu. `/charging` sayfası eklendi. Ürün sayfasına kaydırmalı görsel şeridi, kategorilere üç sütunlu düzen geldi.
- **Değerlendirme ve düzeltmeler:** Tesla'nın görselleri ve metinleri alınmadı. Powerwall kapağındaki döşemeli küre, kamu malı Natural Earth kıyı verisinden kodla çizildi; diğer fotoğraflar Pexels'ten seçilip `/credits` sayfasına yazıldı. İlk denemede araçlar başlığın üstüne biniyordu, görsellerin konumu değiştirildi. Test sürüşü bağlantısının seçili modeli taşımadığı ve örnek yorumlarda aynı kişinin tekrarlandığı fark edilip düzeltildi. Sepet, ödeme ve randevu kodlarına dokunulmadı; akışlar yeniden denendi.
- **Öğrenci notu (taslak):** Bir sayfayı benzetmek için önce bölümlerine ayırmak gerekiyor. Bölümleri bileşen yapınca sekiz model sayfası aynı parçalarla, yalnızca veri değiştirilerek kuruldu.

## Kayıt 21 - Megapack sayfasının yeniden kurulması
- **Araç:** Claude Code
- **İstem:** "tesla.com/tr_tr/megapack sayfasını doğru yap, hiçbir şey aynı değil."
- **Çıktı:** Tesla'nın Megapack sayfası baştan sona ölçüldü ve 13 bölümü aynı sırayla kuruldu: kapak, rakamlar, şebeke, endüstriyel depolama, Megablock, kart şeridi, fabrika, yazılım, bakım, kaynaklar, etki, güncelleme formu ve tam ekran kapanış. `StoryCardRail` ve `UpdatesForm` bileşenleri yazıldı, `StoryMedia` farklı görsel oranlarını ve kart düzenini destekler oldu.
- **Değerlendirme ve düzeltmeler:** Beyaz batarya ünitelerinin özgür lisanslı fotoğrafı bulunamadığı için üniteler Three.js ile üç boyutlu çizildi ve Pexels'ten alınan çöl, tarla ve şantiye fotoğraflarına yerleştirildi. Üst menü bu sayfada daralıyordu, form başlığı da büyük kalmıştı; ikisi düzeltildi. Metinler bu proje için yazıldı.
- **Öğrenci notu (taslak):** Benzer fotoğraf bulunamayınca görseli kendimiz üretmek de bir çözüm. Bölümler bileşen olduğu için yeni sayfa çoğunlukla veri yazarak kuruldu.

## Kayıt 22 - Model sayfalarına video eklenmesi
- **Araç:** Claude Code
- **İstem:** "Megapack sayfasında orijinal sitede video oynuyor, senin hazırladığında bunlar yok."
- **Çıktı:** Tesla'nın sayfalarında video bulunan bölümler tek tek çıkarıldı. Megapack, Powerwall ve beş araç sayfasına Pexels'ten alınan 10 video eklendi. Videolar kırpıldı, sesi atıldı ve ffmpeg ile küçültüldü (toplam 15 MB). `BaseVideo` atomu yazıldı.
- **Değerlendirme ve düzeltmeler:** Bütün videoların sayfa açılırken inmesi siteyi yavaşlatırdı; bu yüzden dosya ancak video ekrana yaklaşınca isteniyor ve ekrandan çıkınca duruyor. Durdur/oynat düğmesi eklendi, cihazında hareketi azaltmayı seçen kişide video kendiliğinden başlamıyor. Kullanılmayan 12 eski fotoğraf kaldırıldı.
- **Öğrenci notu (taslak):** Video eklemek yalnızca `<video>` etiketi yazmak değil; ne zaman ineceğini ve ne zaman duracağını da düşünmek gerekiyor.

## Kayıt 23 - Bütün sayfaların gerçek siteyle karşılaştırılması
- **Araç:** Claude Code
- **İstem:** "Gerçek siteyle karşılaştır, tüm sayfaların eksiklerini ve fazlalıklarını bul. Tesla Shop'ta öne çıkarılanlar diye bir şey yok, metinler çok farklı. Puntoları ayarla; metin ve özellikle başlıklar aynı olmalı."
- **Çıktı:** Tesla'nın ana sayfa, model, enerji, şarj, mağaza, karşılaştırma, test sürüşü, hakkımızda ve iletişim sayfaları tek tek açılıp başlıkları, bölüm sırası ve yazı boyutları çıkarıldı. Fazla olan bölümler kaldırıldı (ana sayfadaki ürün rafı ve kampanyalar, model sayfalarındaki aksesuar rafı), eksik olanlar eklendi (`/inventory`, şarj genel sayfası, mağaza menüsü, "En Çok Satanlar" ve kategori içindeki alt bölümler). Kısa başlıklar, düğme ve kategori adları, ürün adları ve teknik değerler Tesla'dakiyle eşleştirildi.
- **Değerlendirme ve düzeltmeler:** Açıklama paragrafları kopyalanmadı. Noktalama değiştirmek metni özgün yapmadığı ve ödev belgesi metin kopyalamayı yasakladığı için aynı konuda, benzer uzunlukta yeni cümleler yazıldı. İlk ölçümler dar pencerede alındığı için yazılar küçük çıkmıştı; 1440 piksel genişlikte yeniden ölçülüp düzeltildi. Model S ve Model X'te iki sürümün değerleri aynı başlık altında karışmıştı, Plaid ayrı bir grup yapıldı.
- **Öğrenci notu (taslak):** Tesla'nın yazı boyutları pencere genişliğine göre değişiyor; iki siteyi aynı genişlikte karşılaştırmak gerekiyor. Başlık ve teknik değer bilgi verir, uzun metin ise yazarının eseridir.

## Kayıt 24 - Gereksinim belgesine göre son denetim
- **Araç:** Claude Code
- **İstem:** "Bu gereksinim listesini kontrol et, her şey birebir aynı olsun."
- **Çıktı:** Belgedeki sayısal sınırlar, katman kuralları, sayfa ve pencere listesi betiklerle tek tek denetlendi. Depo GitHub'dan boş bir klasöre indirilip `npm install`, tip kontrolü, `nuxt build`, `nuxt generate` ve testler sıfırdan çalıştırıldı. Pencereler, formlar, 404 ve giriş koruması masaüstü ile mobilde, görünüm ayrıca tablette denendi.
- **Değerlendirme ve düzeltmeler:** `nuxt generate`, bir önceki adımda eklenen Envanter sayfasının renk bağlantıları yüzünden hata veriyordu; sorgulu adresler statik üretimden çıkarılarak çözüldü. `BaseVideo` atomu başka bir atomu kullanıyordu, bağımlılık kaldırıldı. Kategori sayfasında kaybolan sayfalama geri getirildi. Dört şablon bileşenine `<script setup lang="ts">`, tasarım sayfasına render kuralı ve yükleme durumu eklendi.
- **Öğrenci notu (taslak):** Çalışan bir projede yeni sayfa eklemek başka bir komutu bozabiliyor. Teslimden önce projeyi başka biri gibi sıfırdan kurup denemek gerekiyor.

## Kayıt 25 - Fotoğraflardaki araçların güncel Tesla modelleriyle değiştirilmesi
- **Araç:** Claude Code
- **İstem:** "Fotoğraflardaki arabaların aynısı, resimlerin aynısı olması gerekiyor."
- **Çıktı:** Eski kasa araç gösteren sahneler, seçici kesitleri ve Tesla olmayan aksesuar fotoğrafları belirlendi; 60'tan fazla görsel, yeni kasa Model S, Model 3, Model X ve Model Y'yi gösteren özgür lisanslı fotoğraflarla değiştirildi. Model 3 ve Model Y kapaklarında araç kesiti, Tesla'nın sayfasındaki kompozisyona benzeyen bir yol fotoğrafına yerleştirildi.
- **Değerlendirme ve düzeltmeler:** Tesla'nın kendi fotoğrafları kopyalanmadı; ödev notu eklemek kullanım hakkı vermiyor. Yeni kasa Model X'in kırmızı, mavi, siyah ve beyaz fotoğrafı bulunamadığı için gri aracın boyası renklendirildi. Montajda eski tekerleklerin görünmesi ve mobil kırpımların aracı kesmesi düzeltildi. Bisiklet taşıyıcı ile çeki demirinin yakın çekimi için Tesla fotoğrafı bulunamadı, temsilî görseller kaldı. Değiştirilen her görselin kaynağı ve yapılan işlem `/credits` sayfasına yazıldı.
- **Öğrenci notu (taslak):** Bir fotoğrafı düzenlemek de lisansa bağlı; CC BY-SA fotoğraftan üretilen görsel aynı lisansla ve değişiklik belirtilerek paylaşılmalı.

## Kayıt 26 - Üst menü, logo yazısı ve ikonlar
- **Araç:** Claude Code
- **İstem:** "Logo ve ikonlar çok farklı; Tesla'nın sitesinden almasan da kendin tasarla ama aynılarını üret."
- **Çıktı:** Tesla'nın üst menüsü tarayıcıda ölçüldü (56 px yükseklik, 120 x 24 px logo alanı, 24 px ikon, 32 px düğme). Aynı ölçülerde özgün bir SVG yazı çizildi; sağ tarafa Destek, Bölge ve Dil, Hesap ikonları kondu, Shop doğrudan bağlantı oldu. Bölge ve Dil penceresi eklendi.
- **Değerlendirme ve düzeltmeler:** Tesla'nın logosu tescilli olduğu ve gereksinimler orijinal logoyu yasakladığı için harf biçimleri kopyalanmadı; ikonlar da bu proje için çizildi. Arama ve sepet mağaza sayfalarında, dolu sepet her sayfada görünür; favoriler, arama ve sepet mobil menüye, arama ve favoriler Keşfet menüsüne taşındı.
- **Öğrenci notu (taslak):** Bir tasarımın ölçü ve düzeninden ilham almak ile tescilli işaretini kopyalamak farklı şeylerdir.

## Kayıt 27 - Sayfa sayfa ikinci karşılaştırma
- **Araç:** Claude Code
- **İstem:** "Ödevi gerçek Tesla sitesiyle sayfa sayfa kıyasla, tıklanabilecek her şeye tıkla; metinler aynı olsun, logoyu daha fazla benzet."
- **Çıktı:** Gerçek sitenin sayfaları ve menüleri tarayıcıda gezilip başlık, düğme ve bağlantı listesi çıkarıldı. Model Y ve Model 3 sayfalarına Premium ve Performance sekmeleri, `/supercharger`, `/updates` ve `/learn` sayfaları, karşılaştırmaya donanım bölümleri, envantere durum, renk ve sıralama seçimi, test sürüşüne sürüm tercihi, desteğe arama eklendi. Menü bağlantıları ve kısa başlıklar eşleştirildi, logo yazısı keskin köşeli olarak yeniden çizildi.
- **Değerlendirme ve düzeltmeler:** Başlık, düğme, ürün adı ve teknik değerler aynı tutuldu; uzun açıklamalar aynı konuda yeniden yazıldı. Bir metnin birkaç kelimesini değiştirmek onu özgün yapmaz. Tescilli logonun harf biçimleri kopyalanmadı. Envanterde Premium araçların temel sürüm değerlerini göstermesi, Supercharger kapağında başlığın resmin altında kalması ve kırmızı Model Y kesitinin kesik ucu düzeltildi. Bütün sayfalarda düğmelere basan bir betikle konsol hatası, taşma ve kırık bağlantı arandı; bulunmadı.
- **Öğrenci notu (taslak):** Sürüm sekmeleri tek bir veri dosyasından geldiği için yeni bir sürüm eklemek bileşen yazmayı gerektirmiyor.

## Kayıt 28 - Şarj ve Shop menüleri
- **Araç:** Claude Code
- **İstem:** "Shop'a ve Şarj'a tekrar bak, sitenin en üstünde duran kısım yanlış." (iki ekran görüntüsüyle)
- **Çıktı:** Gerçek menülerin ölçüleri ve bağlantıları tarayıcıda okundu. Şarj menüsüne beyaz zeminde dört ürün kartı, Shop menüsüne üzerine gelince açılan "Şarj" ve "Araç Aksesuarları" paneli eklendi. Yeni bağlantılar için `/supercharger-for-business` ve `/destination-charging` sayfaları yazıldı.
- **Değerlendirme ve düzeltmeler:** Önceki kayıtta Shop'un alt menüsü olmadığı yazılmıştı; bu yanlıştı, fareyle üzerine gelmeden bakıldığı için kaçmıştı. Şarj ünitelerinin görselleri proje için çizildi, soket ve jant özgür lisanslı fotoğraflardan kesildi.
- **Öğrenci notu (taslak):** Bir menüyü karşılaştırırken tıklamak yetmiyor, üzerine gelince ne açıldığına da bakmak gerekiyor.

## Kayıt 29 - Eksik sayfalar, dar ekran menüsü, Şarj ve Test sürüşü
- **Araç:** Claude Code
- **İstem:** "Bütün siteyi sayfa sayfa gez, eksikleri not al, sonra oluştur; Şarj sayfasında video yok, test sürüşünde Tercih Yok yok, mavi yerine kırmızı araba koy, Firebase kayıtlarını kontrol et." (sekiz ekran görüntüsüyle)
- **Çıktı:** Gerçek sitenin menüsündeki sayfalar tarayıcıda gezildi ve bizde olmayan 15 sayfa eklendi: Kaporta Atölyesi Desteği, Sertifikalı Kurulum Uzmanı, Destek, Tesla'nızla Tanışın, Etkinlikler, Kariyer, Trip Planner, Şirket Aracı, We, Robot, Araç Güvenlik Raporu, Sertifikalı İkinci El, Cihazlar, Ticari Enerji, Şarj İş Ortakları ve Tesla ile Ortaklık. Dar ekran menüsü iki düzeyli tam ekran yapıldı, Şarj sayfası video kapakla, Test sürüşü sayfası sürüm düğmeleri, takvim ve kırmızı araçla yeniden yazıldı. API'ye `/partners` ucu eklendi.
- **Değerlendirme ve düzeltmeler:** Tesla sitesi bir süre sonra otomatik gezintiyi engelledi; engel aşılmaya çalışılmadı, Shop, Karşılaştır ve Bizi Bul sayfaları bu turda yeniden karşılaştırılmadı. Fotoğraf ve videolar özgür lisanslı kaynaklardan alındı, uzun metinler yeniden yazıldı. Kırmızı araçlı ev, çöl yolu ve gece sokağı görselleri montajdır. Tamirhane, uzman, etkinlik ve ilanlar uydurmadır, sayfada belirtilir. Rota hesabı birim testleriyle, kayıt, sipariş ve randevu akışı Firebase öykünücüsünde denendi; altı koleksiyonun hepsinde kayıt görüldü. İlk ekran görüntülerinde Şarj sayfasındaki düğmelerin dar ekranda fotoğrafın üstüne bindiği fark edilip düzeltildi.
- **Öğrenci notu (taslak):** Benzer sayfaları tek tek yazmak yerine içeriği veri dosyasına koyup aynı bileşenle göstermek hem kodu azaltıyor hem de yeni sayfa eklemeyi kolaylaştırıyor.

## Kayıt 30 - Mağaza sayfasının gerçek mağazayla eşleştirilmesi
- **Araç:** Claude Code
- **İstem:** "Bizim shop sayfamız ile orijinal çok farklı." (iki ekran görüntüsüyle)
- **Çıktı:** Tesla mağazasının ölçüleri, menüleri ve bölümleri tarayıcıda okundu. Üst menü Şarj ve Araç Aksesuarları olarak sadeleştirildi, aksesuar paneli dört model sütununa indirildi, sepet ikonu alışveriş arabası oldu. Kapaktaki oklar kaldırıldı; başlık, düğme ve bant yükseklikleri gerçek değerlere getirildi. En Çok Satanlar gerçek mağazadaki sırayı izler (`featuredRank`).
- **Değerlendirme ve düzeltmeler:** Tesla'nın fotoğrafları kopyalanmadı. Kapakta özgür lisanslı bir fotoğraftan kesilen araç kullanıldı; duvar, sütun ve şarj ünitesi proje için çizildi. Model bantları araç kesitlerinin yol ve göl fotoğraflarına yerleştirilmesiyle yapıldı. İlk denemede araçlar havada duruyordu, düz zeminli fotoğraf ve gölgeyle düzeltildi. Giyim, Yaşam Tarzı, Enerji, Cybertruck ve Yedek Parça gerçek menüde olmadığı için Menü düğmesinin içine taşındı; ödevin istediği 10 kategori korunur. Aydınlatmalı kapı eşiği bizde Model Y için değil Model S için vardır.
- **Öğrenci notu (taslak):** Bir sayfanın farklı görünmesinin nedeni çoğu zaman tek bir şey değil; menü sayısı, boşluklar ve yazı boyutları birlikte değişince benzerlik ortaya çıkıyor.

## Kayıt 31 - Bütün sayfaların gerçek siteyle son karşılaştırması
- **Araç:** Claude Code
- **İstem:** "Site nin ön yüzü ve tasarımı için son kontrollerini yap, tıklanabilecek her şeye tıklayarak bunu dene, eksikleri not al ve güncelleme yapalım."
- **Çıktı:** Gerçek sitenin yaklaşık 40 sayfası tarayıcıda gezildi; başlık, düğme, yazı boyutu ve bölüm sırası bizimkiyle yan yana not alındı. İşletmeler İçin Supercharger ve Araç Güvenlik Raporu sayfaları yeniden kuruldu (`StoryBars`, `StoryQuestions`). Karşılaştırma sayfası iki araçla açılıyor, "Ekle" ile üçüncüsü geliyor. Model sayfalarına kapanış bölümü, "Ek Bilgi" bağlantıları ve sürüm sekmeli özellik tablosu eklendi. Kariyer, Filo, Supercharger, İletişim, Öğren ve Gizlilik sayfalarındaki eksikler tamamlandı.
- **Değerlendirme ve düzeltmeler:** Uzun paragraflar kopyalanmadı, aynı bilgi kendi cümlelerimizle yazıldı. Grafikteki değerler raporda yazanlarla aynıdır; diğer bölge ve yol türleri için veri olmadığından gerçek sayfadaki iki seçim kutusu konmadı. Dar ekranda grafiğin tablosu sayfayı yana taşırıyordu, düzeltildi. Gerçek sitede şu an boş olan envanter sayfasında kendi örnek araçlarımız bırakıldı.
- **Öğrenci notu (taslak):** Sayfaları tek tek gezip farkları listelemek, "benzemiyor" demekten daha işe yarıyor; her madde küçük ve denetlenebilir bir işe dönüşüyor.

## Kayıt 32 - Kendin Tasarla sayfası ve Yatırımcı İlişkileri
- **Araç:** Claude Code
- **İstem:** "Kendin tasarla sayfasını kontrol et çok eksikler var, keşfete tıklayınca yatırımcı ilişkileri Tesla'nın orijinal sitesine bağlanıyor, bunları düzelt."
- **Çıktı:** Gerçek tasarım sayfasındaki sürüm, renk, jant ve kabin seçenekleri tek tek denenip fiyatları not alındı. Sayfa yeniden kuruldu: araç üzerindeki "+" işaretleri ve özellik panelleri, Premium'un alt seçenekleri, tasarruf hesabı, finansman penceresi, ÖTV ve KDV dökümü, sayfa içi ön talep formu. Hesap `utils/carPrice.ts` dosyasına ayrıldı ve 4 testle denetlendi. Menüdeki `ir.tesla.com` bağlantısının yerine proje içinde Yatırımcı İlişkileri sayfası yapıldı.
- **Değerlendirme ve düzeltmeler:** Fiyatlar gerçek siteyle karşılaştırıldı; giriş sürümü 3.229.332, Premium 3.906.000, Performance 4.966.500 lira çıkıyor. Araç görselleri Tesla'dan alınmadı, özgür lisanslı bir kesitin boyası değiştirilerek üretildi. Gerçek formdaki T.C. kimlik numarası alanı gizlilik nedeniyle konmadı. Yatırımcı belgelerinin kendisi projede yok, pencerede bu açıkça yazıyor.
- **Öğrenci notu (taslak):** Fiyatın nasıl hesaplandığını çözünce (vergi matrahı, ÖTV, KDV) seçenek değiştikçe toplamı elle yazmaya gerek kalmadı.

## Kayıt 33 - Logo yazısının stili
- **Araç:** Claude Code
- **İstem:** İki ekran görüntüsüyle: "bu yazıyı böyle yap."
- **Çıktı:** `TeslaLogo.vue` içindeki harfler yeniden çizildi: E üç ayrı çizgi, A'nın üst çizgisi ayrık, uçlar eğik kesim.
- **Değerlendirme ve düzeltmeler:** Tescilli logo kopyalanmadı; harfler aynı stilde ama kendi ölçüleriyle ve pahlı köşelerle çizildi. Beyaz ve koyu zeminde, geniş ve dar ekranda kontrol edildi.

## Kayıt 34 - Tasarım sayfasında renk fiyatı ve videolar
- **Araç:** Claude Code
- **İstem:** "Renk değişince fiyat artışını gözlemleyemedim, bu kısmı test etmeni istiyorum ve kendin tasarla kısmında videolar var mı orijinal sitede?"
- **Çıktı:** Sürüm kartına "Özellikleri Görüntüleyin" düğmesi ve tam ekran, sekmeli, videolu `FeaturesDialog.vue` penceresi eklendi. Araç üzerindeki "+" panelleri de video gösteriyor.
- **Değerlendirme ve düzeltmeler:** Her sürümde bütün renkler denendi. Temel Model Y'de dört rengin de fiyatı 36.200 lira olduğu için toplam değişmiyor; gerçek sitede de böyle. Hesap değiştirilmedi, bunu anlatan kısa bir satır eklendi. Tesla'nın videoları alınmadı, projedeki özgür lisanslı videolar kullanıldı.

## Kayıt 35 - Bonuslar: karanlık tema, performans ve erişilebilirlik
- **Araç:** Claude Code
- **İstem:** "Bunlar da hocanın bonusları, canlıya almak projeyi bozabilir, dil ayarları da; yapılabilecek olanları projeme eklemeni istiyorum."
- **Çıktı:** `useTheme` ve `ThemeToggle` ile karanlık tema eklendi. Büyük fotoğrafların küçük kopyaları üretildi (`utils/smallImages.ts`), ortak pencereler ilk açıldıklarında yüklenir oldu (`OverlayHost.vue`), HTML sıkıştırıldı. Tema kontrastı ve görsel listesi için 5 test yazıldı.
- **Değerlendirme ve düzeltmeler:** Yeni sürüm eskisiyle 42 ekran görüntüsünde karşılaştırıldı. Şarj ve Kariyer kapaklarının derlenmiş sitede siyah çıktığı görüldü; neden, aynı güçteki iki stil kuralının dosya sırasına bağlı olmasıydı, `:where()` ile giderildi. Pencereler geç yüklenince ilk tıklamada açılmıyordu, pencere öğesinin hazır olması beklenerek düzeltildi. Soluk sekme yazılarının kontrastı artırıldı. Mobil performans puanı bazı sayfalarda 80'in altında kaldı. Canlı yayın ve çoklu dil yapılmadı.
- **Öğrenci notu (taslak):** Hız için yapılan bir değişiklik başka bir yeri bozabiliyor; her değişiklikten sonra hem puana hem de sayfanın çalışmasına bakmak gerekiyor.
