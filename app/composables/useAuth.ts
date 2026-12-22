const MESSAGES: Record<string, string> = {
  'auth/email-already-in-use': 'Bu e-posta adresiyle bir hesap zaten var.',
  'auth/invalid-credential': 'E-posta veya parola hatalı.',
  'auth/wrong-password': 'E-posta veya parola hatalı.',
  'auth/user-not-found': 'E-posta veya parola hatalı.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz sonra tekrar deneyin.',
  'auth/network-request-failed': 'Bağlantı kurulamadı. İnternetinizi kontrol edin.',
  'auth/weak-password': 'Daha güçlü bir parola seçin.'
}

/** Kimlik işlemlerini çalıştırır; yükleniyor durumunu ve anlaşılır hata mesajını yönetir. */
export function useAuth() {
  const store = useAuthStore()
  const isPending = ref(false)
  const error = ref('')

  async function run(action: () => Promise<void>): Promise<boolean> {
    isPending.value = true
    error.value = ''
    try {
      await action()
      return true
    } catch (err: unknown) {
      const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : ''
      error.value = MESSAGES[code] ?? 'İşlem tamamlanamadı. Lütfen tekrar deneyin.'
      return false
    } finally {
      isPending.value = false
    }
  }

  return {
    user: computed(() => store.user),
    isLoggedIn: computed(() => store.isLoggedIn),
    isPending,
    error,
    run,
    login: (email: string, password: string) => run(() => store.login(email, password)),
    register: (name: string, email: string, password: string) => run(() => store.register(name, email, password)),
    resetPassword: (email: string) => run(() => store.resetPassword(email)),
    logout: () => run(() => store.logout())
  }
}
