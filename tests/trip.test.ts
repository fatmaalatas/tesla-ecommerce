import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CITIES } from '../data/cities'
import type { StoreLocation } from '../types'
import type { TripRequest } from '../utils/trip'
import { planTrip, roadDistance } from '../utils/trip'

const chargers = (JSON.parse(readFileSync(new URL('../server-api/src/data/locations.json', import.meta.url), 'utf8')) as StoreLocation[]).filter(l => l.type === 'charger')
const city = (name: string) => {
  const found = CITIES.find(c => c.name === name)
  if (!found) throw new Error(`${name} listede yok`)
  return found
}
const plan = (from: string, to: string, extra: Partial<TripRequest> = {}) => planTrip({ from: city(from), to: city(to), range: 500, startCharge: 100, endCharge: 20, chargers, ...extra })

describe('planTrip', () => {
  it('yakın şehre molasız gider', () => {
    const trip = plan('İstanbul', 'Bursa')
    expect(trip?.stops).toHaveLength(0)
    expect(trip?.arrive).toBeGreaterThanOrEqual(20)
  })
  it('uzun yolda mola ekler ve istenen dolulukla varır', () => {
    const trip = plan('İstanbul', 'Antalya')
    expect(trip?.stops.length).toBeGreaterThan(0)
    expect(trip?.arrive).toBeGreaterThanOrEqual(20)
    expect(trip?.stops.every(s => s.arrive >= 10 && s.leave >= s.arrive)).toBe(true)
  })
  it('menzil içinde istasyon yoksa null döner', () => {
    expect(plan('İstanbul', 'Antalya', { chargers: [] })).toBeNull()
  })
  it('bütün şehir çiftlerinde sonlanır ve varış koşulunu korur', () => {
    for (const from of CITIES) for (const to of CITIES) {
      const trip = planTrip({ from, to, range: 420, startCharge: 90, endCharge: 15, chargers })
      if (trip) expect(trip.arrive).toBeGreaterThanOrEqual(14)
    }
  })
})

it('roadDistance İstanbul - Ankara için gerçeğe yakındır', () => {
  expect(roadDistance(city('İstanbul'), city('Ankara'))).toBeGreaterThan(400)
  expect(roadDistance(city('İstanbul'), city('Ankara'))).toBeLessThan(480)
})
