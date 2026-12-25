export type Theme = 'light' | 'dark'

/**
 * Açık ve karanlık tema seçimi. Çerezde tutulur, çünkü sunucu sayfayı doğru renkte üretebilmek için
 * seçimi bilmelidir. Önceden üretilmiş sayfalarda çerezi nuxt.config.ts içindeki kısa betik okur.
 */
export function useTheme() {
  const theme = useCookie<Theme>('theme', { default: () => 'light', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
  /** Hazır HTML'de seçim bilinmez; düğmenin yazısı bu yüzden hidrasyondan sonra değişir. */
  const mounted = ref(false)
  onMounted(() => { mounted.value = true })
  const isDark = computed(() => mounted.value && theme.value === 'dark')
  const toggle = (): void => { theme.value = theme.value === 'dark' ? 'light' : 'dark' }
  return { theme, isDark, toggle }
}
