# Kısa Rapor (taslak)

> Bu taslağı kendi deneyiminizle tamamlayın; teslim metni en çok 2 sayfa olmalı.

## Karşılaşılan zorluklar
- **Hidrasyon:** Sunucu, tarayıcıdaki sepeti ve oturumu bilmez. Bu bilgiler hidrasyon bittikten sonra yüklenerek uyuşmazlık giderildi.
- **İki veri kaynağı:** Herkese açık katalog Express'ten, kullanıcı verisi Firestore'dan gelir. `UserBackend` arayüzü bileşenleri Firebase ayrıntısından ayırır.
- **Harita:** Leaflet yalnızca tarayıcıda çalıştığı için sayfa açıldıktan sonra yüklenir. İğnelerin yanlış yerde görünmesi, CSS döndürmesi iç öğeye taşınarak çözüldü.
- **Yetkilendirme:** Middleware yalnızca kullanıcıyı yönlendirir; asıl koruma Firestore kurallarındadır.

## Yapay zekanın katkısı
Denetim, kodun büyük bölümü, örnek veri ve testler yapay zeka ile üretildi (`AI-LOG.md`).

## Yetersiz kaldığı noktalar
- İlk hidrasyon çözümü hatalıydı, tarayıcı testiyle yakalandı.
- Toplu ad değiştirme bazı başlıkları bozdu ("Model Seçin" → "Vegaeçin"); ekranda fark edilip düzeltildi.
- Giriş, profil yüklenmeden tamamlanmış sayılıyordu ve kullanıcı yeniden giriş sayfasına dönüyordu. Demo modunda görünmeyen bu hata Firebase ile denenince ortaya çıktı.
- Emülatör için önerilen araç sürümü kurulu Java ile uyumsuzdu.

## Kendi değerlendirmem
_(Taslak: Claude Code yazdı. Okuyup kendi deneyiminize göre değiştirin, ardından bu satırı silin.)_

Projede en çok zaman alan konu, aynı sayfanın hem sunucuda hem tarayıcıda çalışması oldu. Sepet ve oturum gibi yalnızca tarayıcıda bulunan bilgilerin ne zaman yükleneceği, render modlarının neden ayrıldığını somut olarak gösterdi.

Yapay zeka kod yazmayı hızlandırdı, fakat ürettiği her çözüm doğru değildi. Hataların bir kısmı testlerle, bir kısmı ise yalnızca sayfaya bakınca ortaya çıktı. Bu yüzden kodu kabul etmeden önce çalıştırıp denemek gerekiyor.

Projenin zayıf yanı, sipariş tutarının tarayıcıda hesaplanmasıdır. Devam edilseydi ilk adım, fiyat ve stok kontrolünü sunucuya taşımak olurdu.
