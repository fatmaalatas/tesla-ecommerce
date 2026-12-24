import type { StoreLocation } from '~~/types'

export interface TripPoint { name: string, lat: number, lng: number }
export interface TripStop extends TripPoint { arrive: number, leave: number, minutes: number }
export interface TripPlan { distance: number, driveMinutes: number, chargeMinutes: number, arrive: number, stops: TripStop[] }
export interface TripRequest { from: TripPoint, to: TripPoint, range: number, startCharge: number, endCharge: number, chargers: Pick<StoreLocation, 'name' | 'lat' | 'lng'>[] }

/** Kuş uçuşu mesafe karayoluna bu katsayıyla çevrilir. */
const ROAD_FACTOR = 1.25
const SPEED = 85
/** Molaya en az bu dolulukla varılır, moladan en çok bu dolulukla çıkılır. */
const RESERVE = 10
const FULL_STOP = 80
const MINUTES_PER_PERCENT = 0.4
const MAX_STOPS = 8

export function roadDistance(a: Pick<TripPoint, 'lat' | 'lng'>, b: Pick<TripPoint, 'lat' | 'lng'>): number {
  const rad = (deg: number): number => deg * Math.PI / 180
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(h)) * ROAD_FACTOR
}

/** Yaklaşık rota: her adımda menzil içindeki, varışa en çok yaklaştıran istasyonu seçer. Ulaşılamıyorsa `null`. */
export function planTrip({ from, to, range, startCharge, endCharge, chargers }: TripRequest): TripPlan | null {
  const percent = (km: number): number => km / range * 100
  const stops: TripStop[] = []
  let here: TripPoint = from
  let charge = startCharge
  let distance = 0

  while (charge - percent(roadDistance(here, to)) < endCharge) {
    if (stops.length >= MAX_STOPS) return null
    const left = roadDistance(here, to)
    const next = chargers
      .map(c => ({ ...c, leg: roadDistance(here, c), rest: roadDistance(c, to) }))
      .filter(c => c.rest < left - 20 && c.leg + c.rest < left * 1.35 && charge - percent(c.leg) >= RESERVE)
      .sort((a, b) => a.rest - b.rest)[0]
    if (!next) return null
    const arrive = Math.round(charge - percent(next.leg))
    // Varışa yetecek kadar şarj edilir; yetmiyorsa üst sınıra kadar doldurulup yola devam edilir.
    const leave = Math.max(arrive, Math.min(FULL_STOP, Math.ceil(percent(next.rest) + endCharge)))
    // Hedef varış doluluğu tek molada alınamayacak kadar yüksekse son istasyonda tamamen doldurulur.
    const final = leave === FULL_STOP && !chargers.some(c => roadDistance(c, to) < next.rest - 20) ? 100 : leave
    stops.push({ name: next.name, lat: next.lat, lng: next.lng, arrive, leave: final, minutes: Math.round((final - arrive) * MINUTES_PER_PERCENT) + 5 })
    distance += next.leg
    here = next
    charge = final
  }
  const last = roadDistance(here, to)
  distance += last
  return { distance: Math.round(distance), driveMinutes: Math.round(distance / SPEED * 60), chargeMinutes: stops.reduce((sum, s) => sum + s.minutes, 0), arrive: Math.round(charge - percent(last)), stops }
}
