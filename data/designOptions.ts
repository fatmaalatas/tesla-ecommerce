/** Sürüm, jant ve kabin seçenekleri. Adlar Tesla'nınkilerdir, fiyat farkları örnektir. */
export interface DesignOption { id: string, name: string, price: number, note?: string }
export interface DesignOptions { trims: DesignOption[], wheels: DesignOption[], cabins: DesignOption[] }

export const PAINT_NAMES: Record<string, string> = { white: 'Pearl White', black: 'Diamond Black', blue: 'Deep Blue', red: 'Ultra Red', graphite: 'Stealth Grey', silver: 'Quicksilver' }

const cabins: DesignOption[] = [{ id: 'black', name: 'All Black İç Mekan', price: 0 }, { id: 'white', name: 'Black and White İç Mekan', price: 55000 }]
const plaid = (price: number): DesignOption[] => [{ id: 'base', name: 'Dört Çeker', price: 0, note: 'Çift Motor' }, { id: 'plaid', name: 'Plaid', price, note: 'Üç Motor' }]

export const designOptions: Record<string, DesignOptions> = {
  'model-y': {
    trims: [{ id: 'base', name: 'Model Y', price: 0, note: 'Arkadan Çekiş' }, { id: 'premium', name: 'Model Y Premium', price: 676668, note: 'Arkadan Çekiş ve Dört Çeker' }, { id: 'performance', name: 'Model Y Performance', price: 1170668, note: 'Dört Çeker' }],
    wheels: [{ id: '18', name: '18\'\' Aperture Jantlar', price: 0 }, { id: '19', name: '19\'\' Crossflow Jantlar', price: 48000 }, { id: '20', name: '20\'\' Helix 2.0 Jantlar', price: 85000 }], cabins
  },
  'model-3': {
    trims: [{ id: 'base', name: 'Model 3', price: 0, note: 'Arkadan Çekiş' }, { id: 'premium', name: 'Model 3 Premium', price: 540000, note: 'Arkadan Çekiş ve Dört Çeker' }, { id: 'performance', name: 'Model 3 Performance', price: 960000, note: 'Dört Çeker' }],
    wheels: [{ id: '18', name: '18\'\' Photon Jantlar', price: 0 }, { id: '19', name: '19\'\' Nova Jantlar', price: 60000 }], cabins
  },
  'model-s': { trims: plaid(1200000), wheels: [{ id: '19', name: '19\'\' Magnetite Jantlar', price: 0 }, { id: '21', name: '21\'\' Velarium Jantlar', price: 160000 }], cabins },
  'model-x': { trims: plaid(1100000), wheels: [{ id: '20', name: '20\'\' Perihelix Jantlar', price: 0 }, { id: '22', name: '22\'\' Machina Jantlar', price: 190000 }], cabins },
  'cybertruck': { trims: [{ id: 'base', name: 'Dört Çeker', price: 0, note: 'Çift Motor' }, { id: 'beast', name: 'Cyberbeast', price: 1400000, note: 'Üç Motor' }], wheels: [{ id: '20', name: '20\'\' Cyber Jantlar', price: 0 }], cabins }
}
const fallback: DesignOptions = { trims: [{ id: 'base', name: 'Standart', price: 0 }], wheels: [{ id: '20', name: '20\'\' Jantlar', price: 0 }], cabins }
export const optionsFor = (slug: string): DesignOptions => designOptions[slug] ?? fallback
