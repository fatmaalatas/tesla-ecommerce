/**
 * Yerel sepeti ve oturumu, hidrasyon tamamen bittikten sonra yükler.
 * Sunucu bu bilgileri bilmediği için erken yüklemek uyuşmazlık yaratır. app:mounted yetmez:
 * o anda useAsyncData bekleyen sayfalar henüz hidrasyonunu tamamlamamış olabilir.
 */
export default defineNuxtPlugin(() => {
  onNuxtReady(() => {
    useCartStore().hydrate()
    useFavoritesStore().hydrate()
    void useAuthStore().ready()
  })
})
