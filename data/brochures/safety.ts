import type { BarGroup, StoryItem } from '~~/types'

/** Araç Güvenlik Raporu: sayılar Tesla'nın yayımladığı rapordaki değerlerdir, açıklamalar bu proje için yazılmıştır. */
export const safetyDrops = [
  { value: '9', label: 'Büyük çarpışmalarda düşüş', icon: 'car-crash' },
  { value: '4,1', label: 'Küçük çarpışmalarda düşüş', icon: 'car-crash' },
  { value: '6', label: 'Otoyol dışı çarpışmalarda düşüş', icon: 'building' }
] as const

const groups: BarGroup[] = [
  { name: 'Büyük Kaza Öncesi Kat Edilen Kilometre', values: [{ value: 9_700_000, label: '9,7M' }, { value: 3_300_000, label: '3,3M' }, { value: 1_400_000, label: '1,4M' }, { value: 1_100_000, label: '1,1M' }] },
  { name: 'Küçük Kaza Öncesi Kat Edilen Kilometre', values: [{ value: 2_800_000, label: '2,8M' }, { value: 1_100_000, label: '1,1M' }, { value: 459_000, label: '459K' }, { value: 363_000, label: '363K' }] }
]
export const SAFETY_BARS = {
  title: 'Çarpışma Öncesi Kat Edilen Kilometre', text: 'Sistem açıkken sürülen araçlar, kapalıyken sürülenlere göre daha uzun yolu çarpışmasız gider. Kuzey Amerika, tüm yol sınıfları.',
  series: ['Tesla Assisted Driving ile Sürülen Tesla\'lar', 'Manuel Olarak Kullanılan Tesla\'lar (Aktif Güvenlik Özellikleri)', 'Manuel Olarak Kullanılan Tesla\'lar (Aktif Güvenlik Özellikleri Olmadan)', 'ABD Ortalaması'],
  groups, max: 10_000_000
}

export const safetyPillars = [
  { title: 'Pasif Güvenlik', lines: ['Geniş ezilme bölgeleri', 'Gelişmiş hava yastıkları ve kemerler', 'Düşük devrilme riski'] },
  { title: 'Aktif Güvenlik', lines: ['Otomatik acil frenleme', 'Sürücü yorgunluk uyarısı', 'Kablosuz yazılım güncellemeleri'] },
  { title: 'Yangın Güvenliği', lines: ['Isının yayılmasını önleyen batarya', 'Arızada kendini kapatan devreler', 'Düşük yangın oranı'] }
]

export const SAFETY_FACTS = [
  { value: '32.000', label: 'Her yıl potansiyel olarak kurtarılan hayatlar', text: 'NHTSA, 2023 için ABD yollarında 40.900\'den fazla ölüm bildirdi.' },
  { value: '1.900.000', label: 'Her yıl potansiyel olarak kaçınılabilecek yaralanmalar', text: 'NHTSA, 2023 için ABD yollarında 2.400.000\'den fazla yaralanma bildirdi.' }
]
export const SAFETY_CAUSES = [
  { value: '30', label: 'Alkollü sürüşten kaynaklanan ölümler' }, { value: '44', label: 'Emniyet kemeri takılmayan ölümler' },
  { value: '29', label: 'Aşırı hız kaynaklı ölümler' }, { value: '29', label: 'Dikkat dağınıklığından kaynaklanan çarpışmalar' }
]

export const safetyMethod: StoryItem[] = [
  { title: 'Çarpışma Tanımı', text: 'ABD\'deki 49 CFR § 563.5 kuralı esas alınır. Hava yastığı ya da kemer gergisi çalıştıysa olay büyük çarpışma, çalışmadan hız 150 milisaniyede en az 8 km/s değiştiyse küçük çarpışma sayılır.' },
  { title: 'Çarpışma Sınıflandırması', text: 'Çarpışmadan önceki beş saniyenin herhangi bir anında sistem etkinse olay bu gruba yazılır. Böylece sürücünün son anda devraldığı durumlar da sayıma girer.' },
  { title: 'Bildirilen Verilerde Arızanın Değerlendirilmemesi', text: 'Kimin kusurlu olduğuna bakılmaz; bütün çarpışmalar aynı ölçüyle sayılır. Bu, sürüş biçimlerini tarafsızca karşılaştırmayı sağlar.' },
  { title: 'Aktif Güvenlik Özellikleri Kullanılarak ve Kullanılmadan Manuel Sürüş', text: 'Elle sürülen araçlar iki gruba ayrılır: otomatik fren ve şerit uyarısı gibi özellikleri açık olanlar ile kapalı olanlar.' },
  { title: 'Sunulan Araç Telemetrisi', text: 'Kat edilen yol ve çarpışma kaydı araçlardan aynı yolla toplanır, sonuçlar son on iki ayın toplamı olarak verilir.' },
  { title: 'Otoyol ve Otoyol Dışı Tanımı', text: 'Kavşaksız, bölünmüş ve hızlı yollar otoyol sayılır. Şehir içi sokaklar ve bağlantı yolları diğer gruptadır.' },
  { title: 'Temel ABD Ortalamasını Hesaplama', text: 'Federal Otoyol İdaresi\'nin toplam yol verisi, NHTSA\'nın çarpışma örneklemindeki araç sayısına bölünür.' }
]
export const safetyQuestions: StoryItem[] = [
  { title: 'Tesla neden çarpışma telemetrisini toplar?', text: 'Hangi durumların riskli olduğunu görmek ve sonraki yazılım sürümünü buna göre iyileştirmek için.' },
  { title: 'Araç Güvenlik Raporu hangi tarih aralığını temel alır?', text: 'Son on iki ayı. Her yeni dönem eklendiğinde en eski dönem çıkar.' },
  { title: 'Veriler ne sıklıkla güncellenir?', text: 'Tesla raporu üç ayda bir yeniler. Bu ödevde sayılar sabit metin olarak durur.' },
  { title: 'Tesla neden Araç Güvenlik Raporunda başka veriler (ör. yaralanmalar) paylaşmıyor?', text: 'Araç çarpmanın şiddetini ölçer, yolcunun sağlık durumunu bilmez. Bu yüzden rapor çarpışma türüyle sınırlıdır.' },
  { title: 'Diğer araç şirketleriyle karşılaştırıldığında Tesla neden NHTSA\'ya en fazla çarpışmayı bildiriyor?', text: 'Araçların neredeyse tamamı internete bağlıdır, olay kendiliğinden kaydedilir. Bağlantısı olmayan araçlarda aynı olay görünmeden kalabilir.' },
  { title: 'Tesla Assisted Driving neden ülkemde kullanılamıyor?', text: 'Her ülkenin onay süreci farklıdır. Özellik, yerel kurumlar izin verdikçe açılır.' }
]
