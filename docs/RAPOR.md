# Kısa Rapor (taslak)

> Bu taslağı kendi deneyiminizle tamamlayın; teslim metni en çok 2 sayfa olmalı.

## Karşılaşılan zorluklar
- **Hidrasyon:** Sunucu, tarayıcıdaki sepeti ve oturumu bilmez. Bu bilgiler hidrasyon bittikten sonra yüklenerek uyuşmazlık giderildi.
- **İki veri kaynağı:** Herkese açık katalog Express'ten, kullanıcı verisi Firestore'dan gelir. `UserBackend` arayüzü bileşenleri Firebase ayrıntısından ayırır.
- **Yetkilendirme:** Middleware yalnızca kullanıcıyı yönlendirir; asıl koruma Firestore kurallarındadır.

## Yapay zekanın katkısı
Denetim, kodun büyük bölümü, örnek veri, SVG çizimler ve testler yapay zeka ile üretildi (`AI-LOG.md`).

## Yetersiz kaldığı noktalar
- İlk hidrasyon çözümü hatalıydı, tarayıcı testiyle yakalandı.
- Emülatör için önerilen araç sürümü kurulu Java ile uyumsuzdu.

## Kendi değerlendirmem
_(öğrenci dolduracak)_
