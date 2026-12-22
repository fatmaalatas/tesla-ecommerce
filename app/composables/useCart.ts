import type { Campaign, CartItemOption, Product } from '~~/types'
import { couponProblem } from '~/utils/cart'

/** Sepet işlemlerini bildirim ve kupon doğrulamasıyla birleştirir. */
export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  const toast = useToast()
  const { fetchData } = useApi()

  function addToCart(product: Product, quantity = 1, options: CartItemOption[] = []): boolean {
    if (!cart.add(product, quantity, options)) {
      toast.error(`Bu üründen en fazla ${product.stockCount} adet alabilirsiniz.`)
      return false
    }
    ui.close()
    ui.open('cart')
    return true
  }

  /** Başarılıysa boş metin, değilse hata mesajı döner. */
  async function applyCoupon(code: string): Promise<string> {
    try {
      const campaigns = await fetchData<Campaign[]>('/campaigns')
      const campaign = campaigns.find(c => c.code === code.trim().toLocaleUpperCase('en'))
      if (!campaign) return 'Bu kupon kodu bulunamadı.'
      const problem = couponProblem(cart.items, campaign)
      if (problem) return problem
      cart.setCampaign(campaign)
      toast.success('Kupon uygulandı.')
      return ''
    } catch {
      return 'Kupon şu anda doğrulanamıyor.'
    }
  }

  return { cart, addToCart, applyCoupon }
}
