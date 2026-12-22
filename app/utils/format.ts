import type { OrderStatus } from '~~/types'

export function formatPrice(value: number): string {
  return `${Math.round(value).toLocaleString('tr-TR')} TL`
}

/** Saat dilimi sabittir; sunucu ve tarayıcı aynı metni üretir. */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('tr-TR', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul'
  })
}

export const ORDER_STATUS: Record<OrderStatus, string> = {
  pending: 'Onay bekliyor',
  processing: 'Hazırlanıyor',
  shipped: 'Kargoda',
  delivered: 'Teslim edildi',
  cancelled: 'İptal edildi'
}
