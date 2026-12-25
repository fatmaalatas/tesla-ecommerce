import type { CarQuote, FuelInput } from '~~/types'

const VAT_RATE = 0.2
/** Plaka, tescil ve ulaşım ücreti; vergi matrahına girer. */
export const REGISTRATION_FEE = 5000
export const SAVING_YEARS = 5
/** Aracın 100 km'de harcadığı elektrik (kWh). */
const ELECTRIC_CONSUMPTION = 15.1

export const FUEL_DEFAULTS: FuelInput = { consumption: 7.63, distance: 15000, fuelPrice: 62.6, electricityPrice: 2.8 }

/** Vergisiz araç fiyatından ÖTV, KDV ve ödenecek tutarı hesaplar. */
export function quoteCar(vehicle: number, taxRate: number): CarQuote {
  const base = vehicle + REGISTRATION_FEE
  const exciseTax = base * taxRate
  const vat = (base + exciseTax) * VAT_RATE
  return { vehicle, exciseTax, fee: REGISTRATION_FEE, vat, total: base + exciseTax + vat }
}

/** `quoteCar` işleminin tersi: vergiler dahil fiyattan vergisiz fiyatı bulur. */
export const netPrice = (total: number, taxRate: number): number => total / ((1 + VAT_RATE) * (1 + taxRate)) - REGISTRATION_FEE

/** Beş yılda benzin yerine elektrik kullanmanın kazancı, yüz liraya yuvarlanır. */
export function fuelSaving({ consumption, distance, fuelPrice, electricityPrice }: FuelInput): number {
  const hundreds = distance * SAVING_YEARS / 100
  return Math.max(0, Math.round(hundreds * (consumption * fuelPrice - ELECTRIC_CONSUMPTION * electricityPrice) / 100) * 100)
}
