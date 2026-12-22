export type TestDriveModelId = 'modely' | 'model3';

export interface TestDriveModel {
  id: TestDriveModelId;
  name: string;
  tagline: string;
  rangeWltp: string;
  acceleration: string;
  topSpeed: string;
  image: string;
  badge: string;
}

export interface DriveLocation {
  id: string;
  name: string;
  district: string;
  side: 'Avrupa Yakası' | 'Anadolu Yakası';
  address: string;
  hours: string;
  phone: string;
  availableModels: TestDriveModelId[];
  mapX: number;
  mapY: number;
}

export interface DriveDateOption {
  iso: string;
  dayShort: string;
  dayNum: string;
  monthShort: string;
  fullLabel: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface DriveBookingForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  hasLicense: boolean;
  acceptsContact: boolean;
}

export interface DriveBookingConfirmation {
  referenceCode: string;
  modelName: string;
  locationName: string;
  locationAddress: string;
  dateLabel: string;
  time: string;
  fullName: string;
  email: string;
}

export const defaultTestDriveModel: TestDriveModel = {
  id: 'modely',
  name: 'Model Y',
  tagline: 'Tamamen Elektrikli Orta Boy SUV',
  rangeWltp: '565 km (WLTP)',
  acceleration: '0-100 km/s 5.0 sn',
  topSpeed: '217 km/s',
  image: '/images/nav/model-y.png',
  badge: 'En Popüler'
};

export const testDriveModels: TestDriveModel[] = [
  defaultTestDriveModel,
  {
    id: 'model3',
    name: 'Model 3',
    tagline: 'Tamamen Elektrikli Sedan',
    rangeWltp: '629 km (WLTP)',
    acceleration: '0-100 km/s 4.4 sn',
    topSpeed: '201 km/s',
    image: '/images/nav/model-3.png',
    badge: 'Yeni'
  }
];

export const istanbulLocations: DriveLocation[] = [
  {
    id: 'kanyon',
    name: 'Tesla Kanyon',
    district: 'Levent',
    side: 'Avrupa Yakası',
    address: 'Büyükdere Cad. Kanyon AVM, 34394 Levent/Beşiktaş/İstanbul',
    hours: 'Pzt - Pzr: 10:00 - 22:00',
    phone: '+90 (212) 000 0001',
    availableModels: ['modely', 'model3'],
    mapX: 320,
    mapY: 150
  },
  {
    id: 'istinyepark',
    name: 'Tesla İstinyePark',
    district: 'Sarıyer',
    side: 'Avrupa Yakası',
    address: 'İstinye Bayırı Cad. No:73, 34460 Sarıyer/İstanbul',
    hours: 'Pzt - Pzr: 10:00 - 22:00',
    phone: '+90 (212) 000 0002',
    availableModels: ['modely', 'model3'],
    mapX: 290,
    mapY: 100
  },
  {
    id: 'akasya',
    name: 'Tesla Akasya',
    district: 'Üsküdar',
    side: 'Anadolu Yakası',
    address: 'Çeçen Sok. Akasya AVM, 34660 Üsküdar/İstanbul',
    hours: 'Pzt - Pzr: 10:00 - 22:00',
    phone: '+90 (216) 000 0003',
    availableModels: ['modely', 'model3'],
    mapX: 420,
    mapY: 240
  },
  {
    id: 'tuzla',
    name: 'Tesla Tuzla Servis ve Teslimat',
    district: 'Tuzla',
    side: 'Anadolu Yakası',
    address: 'Orhanlı Mah. Organize Sanayi Bölgesi, 34956 Tuzla/İstanbul',
    hours: 'Pzt - Cum: 09:00 - 18:00',
    phone: '+90 (216) 000 0004',
    availableModels: ['modely'],
    mapX: 520,
    mapY: 310
  }
];

export const availableTimeSlots: TimeSlot[] = [
  { time: '10:00', available: true },
  { time: '11:15', available: true },
  { time: '12:30', available: false },
  { time: '13:45', available: true },
  { time: '15:00', available: true },
  { time: '16:15', available: false },
  { time: '17:30', available: true },
  { time: '18:30', available: true }
];

export function getUpcomingDriveDates(days = 7): DriveDateOption[] {
  const dates: DriveDateOption[] = [];
  const today = new Date();
  
  const dayNames = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const monthNames = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

  for (let i = 1; i <= days; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);

    const jsDay = d.getDay();
    const dayIndex = jsDay === 0 ? 6 : jsDay - 1;
    const dayShort = dayNames[dayIndex] ?? '';
    const dayNum = String(d.getDate()).padStart(2, '0');
    const monthShort = monthNames[d.getMonth()] ?? '';
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${dayNum}`;
    const fullLabel = `${d.getDate()} ${monthShort} ${d.getFullYear()} ${dayShort}`;

    dates.push({
      iso,
      dayShort,
      dayNum,
      monthShort,
      fullLabel
    });
  }

  return dates;
}
