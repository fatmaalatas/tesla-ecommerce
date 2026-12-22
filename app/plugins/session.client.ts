/**
 * Yerel sepeti ve oturumu, sayfa hidrasyonu bittikten sonra yükler.
 * Sunucu bu bilgileri bilmediği için daha erken yüklemek hidrasyon uyuşmazlığı yaratır.
 */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    useCartStore().hydrate()
    useFavoritesStore().hydrate()
    void useAuthStore().ready()
  })
})
