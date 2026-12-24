/** Destek aramasının ve Sık Sorulan Sorular sayfasının ortak kaynağı. */
export const SUPPORT_QUESTIONS = [
  { q: 'Kargo ne kadar sürer?', a: 'Standart kargo 2-4 iş günü, hızlı kargo ertesi iş günüdür. 10.000 TL üzerinde standart kargo ücretsizdir.' },
  { q: 'Kupon kodunu nereye yazarım?', a: 'Sepet sayfasındaki sipariş özetinde kupon alanı bulunur. Her siparişte tek kupon kullanılabilir.' },
  { q: 'Üye olmadan alışveriş yapabilir miyim?', a: 'Sepet ve favorileri misafir olarak kullanabilirsiniz; sipariş vermek için hesap gerekir.' },
  { q: 'Evde hangi şarj ünitesi uygundur?', a: 'Tesisatınızın gücüne bağlıdır. Kurulumdan önce yetkili bir elektrikçiye danışın.' },
  { q: 'Test sürüşü için ne gerekir?', a: 'Geçerli bir B sınıfı sürücü belgesi ve bir hesap yeterlidir. Mağaza ekibi aracı tanıtır, ardından kısa bir güzergâhta siz kullanırsınız.' },
  { q: 'Randevumu nasıl iptal ederim?', a: 'Hesabım bölümündeki Randevularım sayfasında randevunuzun altındaki iptal düğmesini kullanın.' },
  { q: 'Hızlı şarj istasyonunu nasıl bulurum?', a: 'Bizi Bul sayfasında Supercharger süzgecini seçin; istasyonlar haritada görünür.' },
  { q: 'Ürünü iade edebilir miyim?', a: 'Kullanılmamış ürünleri 14 gün içinde iade edebilirsiniz. Koşullar İade ve değişim sayfasındadır.' },
  { q: 'Siparişimi nasıl görürüm?', a: 'Hesabım bölümündeki Siparişlerim sayfasında bütün siparişleriniz listelenir.' }
]

/** Türkçe büyük-küçük harf kuralıyla, sözcük sırasına bakmadan arar. */
export function searchQuestions(query: string) {
  const words = query.toLocaleLowerCase('tr').split(/\s+/).filter(Boolean)
  return SUPPORT_QUESTIONS.filter(item => words.every(w => `${item.q} ${item.a}`.toLocaleLowerCase('tr').includes(w)))
}
