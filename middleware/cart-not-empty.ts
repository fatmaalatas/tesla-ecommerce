/** Boş sepetle ödeme adımlarına girilmesini engeller. */
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const cart = useCartStore()
  cart.hydrate()
  if (!cart.items.length) return navigateTo('/cart')
})
