/** Giriş gerektiren sayfalar; girişten sonra istenen sayfaya geri döner. */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.ready()
  if (!auth.isLoggedIn) return navigateTo({ path: '/auth/login', query: { redirect: to.fullPath } })
})
