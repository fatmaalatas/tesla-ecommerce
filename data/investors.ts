/** Yatırımcı takvimi. Tarihler kamuya açık açıklama günleridir; belgelerin kendisi projede yer almaz. */
export interface Quarter { year: number, quarter: number, date: string }
export interface InvestorYear { year: number, meeting?: string, events: string[], reveals: string[], other: string[] }

const DATES: Record<number, string[]> = {
  2026: ['2026-04-22', '2026-07-22', '2026-10-21'],
  2025: ['2025-04-22', '2025-07-23', '2025-10-22', '2026-01-28'],
  2024: ['2024-04-23', '2024-07-23', '2024-10-23', '2025-01-29'],
  2023: ['2023-04-19', '2023-07-19', '2023-10-18', '2024-01-24'],
  2022: ['2022-04-20', '2022-07-20', '2022-10-19', '2023-01-25'],
  2021: ['2021-04-26', '2021-07-26', '2021-10-20', '2022-01-26'],
  2020: ['2020-04-29', '2020-07-22', '2020-10-21', '2021-01-27']
}
/** Yeni yıldan eskiye; her yılın son çeyreği üstte. */
export const QUARTERS: Quarter[][] = Object.keys(DATES).map(Number).sort((a, b) => b - a)
  .map(year => (DATES[year] ?? []).map((date, i) => ({ year, quarter: i + 1, date })).reverse())

const MEETING = 'Yıllık Rapor ve Yayın'
export const INVESTOR_YEARS: InvestorYear[] = [
  { year: 2026, events: [], reveals: [], other: ['2025 Etki Raporu', '2025 Genişletilmiş Etki Raporu'] },
  { year: 2025, meeting: MEETING, events: [], reveals: ['Megapack 3 ve Megablock'], other: ['2024 Etki Raporu'] },
  { year: 2024, meeting: MEETING, events: [], reveals: [], other: ['2023 Etki Raporu'] },
  { year: 2023, meeting: MEETING, events: ['2023 Yatırımcı Günü'], reveals: [], other: ['2022 Etki Raporu', 'Cybertruck Teslimat Etkinliği'] },
  { year: 2022, meeting: MEETING, events: [], reveals: ['Tesla Semi Teslimat Etkinliği'], other: ['2021 Etki Raporu', '1\'e 3 hisse bölünmesi', 'Yapay Zeka Günü 2'] },
  { year: 2021, meeting: MEETING, events: [], reveals: ['Model S Plaid Teslimat Etkinliği'], other: ['2020 Etki Raporu', 'Tesla Yapay Zeka Günü'] },
  { year: 2020, meeting: MEETING, events: ['Tesla Batarya Günü'], reveals: [], other: ['2019 Etki Raporu', '1\'e 5 hisse bölünmesi'] }
]
