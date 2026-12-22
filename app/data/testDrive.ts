import type { StoreLocation } from '~~/types'

export interface DriveDateOption {
  iso: string
  dayShort: string
  dayNum: string
  monthShort: string
  fullLabel: string
}

export interface TimeSlot {
  time: string
  available: boolean
}

export interface DriveBooking { code: string, model: string, location: StoreLocation, date: string, time: string, name: string, email: string }

export const availableTimeSlots: TimeSlot[] = [
  { time: '10:00', available: true },
  { time: '11:15', available: true },
  { time: '12:30', available: false },
  { time: '13:45', available: true },
  { time: '15:00', available: true },
  { time: '16:15', available: false },
  { time: '17:30', available: true },
  { time: '18:30', available: true }
]

export function getUpcomingDriveDates(days = 7): DriveDateOption[] {
  const dates: DriveDateOption[] = []
  const today = new Date()
  
  const dayNames = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']
  const monthNames = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']

  for (let i = 1; i <= days; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)

    const jsDay = d.getDay()
    const dayIndex = jsDay === 0 ? 6 : jsDay - 1
    const dayShort = dayNames[dayIndex] ?? ''
    const dayNum = String(d.getDate()).padStart(2, '0')
    const monthShort = monthNames[d.getMonth()] ?? ''
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${dayNum}`
    const fullLabel = `${d.getDate()} ${monthShort} ${d.getFullYear()} ${dayShort}`

    dates.push({
      iso,
      dayShort,
      dayNum,
      monthShort,
      fullLabel
    })
  }

  return dates
}
