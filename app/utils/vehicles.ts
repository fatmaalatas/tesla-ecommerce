export const COLOR_NAMES: Record<string, string> = { white: 'Beyaz', black: 'Siyah', blue: 'Mavi', red: 'Kırmızı', graphite: 'Grafit', silver: 'Gümüş' }

export const vehicleImage = (slug: string, color: string): string => `/images/vehicles/${slug}-${color}.webp`
