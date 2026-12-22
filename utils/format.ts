import type { OrderStatus } from '~~/types'

export function formatPrice(value: number): string {
  return `₺\u00A0${Math.round(value).toLocaleString('tr-TR')}`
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

/** Bölüm başlığından sayfa içi bağlantı adı üretir: "Yer Paspasları" → "yer-paspaslari" */
export function sectionId(title: string): string {
  return title.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-')
}
