import type { Campaign, CartItem, CartItemOption, CartTotals, ShippingMethod, ShippingMethodId } from '~~/types'

export const FREE_SHIPPING_LIMIT = 10000
const VAT_RATE = 0.2

export const SHIPPING_METHODS: ShippingMethod[] = [
  { id: 'standard', name: 'Standart kargo', description: '2-4 iş günü. 10.000 TL üzeri ücretsiz.', price: 250 },
  { id: 'express', name: 'Hızlı kargo', description: 'Ertesi iş günü teslim.', price: 490 },
  { id: 'pickup', name: 'Mağazadan teslim', description: 'Volta Levent mağazasından ücretsiz alın.', price: 0 }
]

/** Aynı ürünün farklı seçenekleri sepette ayrı satırdır. */
export function cartItemId(productId: string, options: CartItemOption[] = []): string {
  const key = [...options].sort((a, b) => a.name.localeCompare(b.name)).map(o => `${o.name}=${o.value}`).join('&')
  return key ? `${productId}__${key}` : productId
}

/** Kupon uygulanamıyorsa nedenini, uygulanabiliyorsa null döner. */
export function couponProblem(items: CartItem[], campaign: Campaign): string | null {
  if (!campaign.isActive) return 'Bu kampanyanın süresi dolmuş.'
  const eligible = eligibleTotal(items, campaign)
  if (eligible === 0) return 'Sepetinizde bu kampanyaya uygun ürün yok.'
  if (campaign.minSpend && eligible < campaign.minSpend) {
    return `Bu kupon için en az ${campaign.minSpend.toLocaleString('tr-TR')} TL tutarında uygun ürün gerekir.`
  }
  return null
}

function eligibleTotal(items: CartItem[], campaign: Campaign): number {
  return items
    .filter(i => !campaign.categoryId || i.product.categoryId === campaign.categoryId)
    .reduce((sum, i) => sum + i.total, 0)
}

export function calculateTotals(items: CartItem[], campaign: Campaign | null, shipping: ShippingMethodId): CartTotals {
  const subtotal = items.reduce((sum, i) => sum + i.total, 0)
  let discount = 0
  if (campaign && !couponProblem(items, campaign)) {
    const eligible = eligibleTotal(items, campaign)
    discount = campaign.discountType === 'percentage'
      ? Math.round(eligible * campaign.discountValue / 100)
      : Math.min(campaign.discountValue, eligible)
  }
  const goods = subtotal - discount
  const method = SHIPPING_METHODS.find(m => m.id === shipping)
  const free = items.length === 0 || (shipping === 'standard' && goods >= FREE_SHIPPING_LIMIT)
  const shippingCost = free ? 0 : method?.price ?? 0
  const total = goods + shippingCost
  // Fiyatlara KDV dahildir; burada yalnızca içindeki pay gösterilir.
  return { subtotal, discount, shippingCost, tax: Math.round(total - total / (1 + VAT_RATE)), total }
}

/** Misafir sepeti hesaba eklenirken aynı satırların adetleri stokla sınırlı olarak toplanır. */
export function mergeCarts(remote: CartItem[], guest: CartItem[]): CartItem[] {
  const merged = new Map(remote.map(i => [i.id, { ...i }]))
  for (const item of guest) {
    const existing = merged.get(item.id)
    const quantity = Math.min((existing?.quantity ?? 0) + item.quantity, item.product.stockCount)
    merged.set(item.id, { ...item, quantity, total: item.price * quantity })
  }
  return [...merged.values()]
}
