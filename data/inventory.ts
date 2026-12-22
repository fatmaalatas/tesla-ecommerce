import type { Vehicle } from '~~/types'
import { optionsFor } from '~/data/designOptions'

export type StockCondition = 'new' | 'used' | 'demo'
export interface StockCar { id: string, color: string, /** Sürümün kimliği; değerler buradan bulunur. */ trimId: string, trim: string, price: number, km: number, condition: StockCondition }

export const CONDITIONS: { id: StockCondition, label: string }[] = [{ id: 'new', label: 'Yeni' }, { id: 'used', label: 'Sertifikalı İkinci El' }, { id: 'demo', label: 'Demo Aracı' }]
export const STOCK_SORTS = [
  { value: 'price-asc', label: 'Fiyat: düşükten yükseğe' }, { value: 'price-desc', label: 'Fiyat: yüksekten düşüğe' },
  { value: 'km-asc', label: 'Kilometre: düşükten yükseğe' }, { value: 'km-desc', label: 'Kilometre: yüksekten düşüğe' }
]

/** Örnek stok: her renk için bir yeni, ilk renkler için ikinci el ve demo araç. Aynı modelde sonuç hep aynıdır. */
export function stockOf(vehicle: Vehicle): StockCar[] {
  const { trims } = optionsFor(vehicle.slug)
  return vehicle.colors.flatMap((color, i) => {
    const car = (condition: StockCondition, step: number, km: number, rate: number): StockCar => {
      const trim = trims[(i + step) % trims.length]
      return { id: `${vehicle.slug}-${color}-${condition}`, color, trimId: trim?.id ?? 'base', trim: trim?.note ? `${trim.name === vehicle.name ? '' : `${trim.name.replace(`${vehicle.name} `, '')} · `}${trim.note}` : '', price: Math.round((vehicle.basePrice + (trim?.price ?? 0)) * rate / 1000) * 1000, km, condition }
    }
    return [car('new', 0, 12 + i * 3, 1), ...(i < 3 ? [car('used', 1, 18400 + i * 9700, 0.78 - i * 0.03)] : []), ...(i < 2 ? [car('demo', 2, 2100 + i * 1350, 0.93)] : [])]
  })
}
