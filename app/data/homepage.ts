export type NavSectionId = 'araclar' | 'enerji' | 'sarj' | 'kesfet' | 'shop';

export interface NavLink {
  label: string;
  href: string;
}

export interface NavCard {
  title: string;
  image: string;
  links: NavLink[];
}

export interface NavColumn {
  title: string;
  links: NavLink[];
}

export interface NavItem {
  id: NavSectionId;
  name: string;
  type: 'cards-with-links' | 'columns' | 'cards-only';
  cards?: NavCard[];
  sideLinks?: NavLink[];
  columns?: NavColumn[];
}

export interface HeroData {
  title: string;
  image: string;
  primaryCta: NavLink;
  secondaryCta?: NavLink;
}

export interface CarouselSlide {
  tag?: string;
  subtitle?: string;
  title: string;
  image: string;
  primaryCta: NavLink;
  secondaryCta?: NavLink;
  useRoadsterWordmark?: boolean;
}

export interface PromoCard {
  title: string;
  description: string;
  image: string;
  cta: NavLink;
}

export interface FooterLink {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  {
    id: 'araclar',
    name: 'Araçlar',
    type: 'cards-with-links',
    cards: [
      {
        title: 'Model 3',
        image: '/images/nav/model-3.png',
        links: [{ label: 'Öğren', href: '#' }]
      },
      {
        title: 'Model Y',
        image: '/images/nav/model-y.png',
        links: [
          { label: 'Öğren', href: '#' },
          { label: 'Şimdi Tasarla', href: '/drive?selectedModel=modely' }
        ]
      }
    ],
    sideLinks: [
      { label: 'Test sürüşü', href: '/drive?selectedModel=modely' },
      { label: 'Trip Planner', href: '#' },
      { label: 'Önceden Konfigure Edilmiş Araçlar', href: '#' },
      { label: 'Karşılaştır', href: '#' },
      { label: 'Şirket Aracı', href: '#' },
      { label: 'Filo, Paket', href: '#' },
      { label: 'Araç Uyumluluk Raporu', href: '#' },
      { label: 'Model S', href: '#' },
      { label: 'Model X', href: '#' }
    ]
  },
  {
    id: 'enerji',
    name: 'Enerji',
    type: 'cards-with-links',
    cards: [
      {
        title: 'Powerwall',
        image: '/images/nav/powerwall.png',
        links: [{ label: 'Öğren', href: '#' }]
      },
      {
        title: 'Megapack',
        image: '/images/nav/megapack.png',
        links: [{ label: 'Öğren', href: '#' }]
      }
    ],
    sideLinks: [
      { label: 'Tesla ile Ortaklık Yapın', href: '#' },
      { label: 'Cihazlar', href: '#' },
      { label: 'Ticari', href: '#' }
    ]
  },
  {
    id: 'sarj',
    name: 'Şarj',
    type: 'cards-with-links',
    cards: [
      {
        title: 'Şarj',
        image: '/images/nav/charge.png',
        links: [{ label: 'Öğren', href: '#' }]
      },
      {
        title: 'Evde Şarj',
        image: '/images/nav/home-charge.png',
        links: [{ label: 'Öğren', href: '#' }]
      },
      {
        title: 'Supercharge',
        image: '/images/nav/supercharge.png',
        links: [
          { label: 'Öğren', href: '#' },
          { label: 'Bul', href: '#' }
        ]
      },
      {
        title: 'İşletmeler için Supercharger',
        image: '/images/nav/business-supercharge.png',
        links: [
          { label: 'Öğren', href: '#' },
          { label: 'Search', href: '#' }
        ]
      }
    ],
    sideLinks: [
      { label: 'Destination Charging', href: '#' },
      { label: 'Wall Connector Sahibi Ol', href: '#' }
    ]
  },
  {
    id: 'kesfet',
    name: 'Keşfet',
    type: 'columns',
    columns: [
      {
        title: 'Kaynaklar',
        links: [
          { label: 'Test sürüşü', href: '/drive?selectedModel=modely' },
          { label: 'Etkinlikler', href: '#' },
          { label: 'Bilgi', href: '#' },
          { label: 'Video Kılavuzları', href: '#' }
        ]
      },
      {
        title: 'Konum Hizmetleri',
        links: [
          { label: 'Tesla Sertifikalı Kurulum Uzmanı Bul', href: '#' },
          { label: 'Bir Kaporta Atölyesi Bulun', href: '#' }
        ]
      },
      {
        title: 'Şirket',
        links: [
          { label: 'Hakkında', href: '#' },
          { label: 'Kariyer', href: '#' },
          { label: 'Yatırımcı İlişkileri', href: '#' }
        ]
      }
    ]
  },
  {
    id: 'shop',
    name: 'Shop',
    type: 'cards-only',
    cards: [
      {
        title: 'Şarj',
        image: '/images/nav/shop-charge.png',
        links: []
      },
      {
        title: 'Araç Aksesuarları',
        image: '/images/nav/shop-accessories.png',
        links: []
      }
    ]
  }
];

export const heroData: HeroData = {
  title: 'Model Y',
  image: '/images/hero-model-y.jpg',
  primaryCta: { label: 'Kendin Tasarla', href: '#' },
  secondaryCta: { label: 'Test sürüşü', href: '/drive?selectedModel=modely' }
};

export const vehicleSlides: CarouselSlide[] = [
  {
    subtitle: 'Orta boyutlu SUV',
    title: 'Model Y',
    image: '/images/carousel-model-y.jpg',
    primaryCta: { label: 'Kendin Tasarla', href: '#' },
    secondaryCta: { label: 'Ek Bilgi', href: '#' }
  },
  {
    subtitle: 'Spor Sedan',
    title: 'Model 3',
    image: '/images/carousel-model-3.jpg',
    primaryCta: { label: 'Güncellemeleri Al', href: '#' },
    secondaryCta: { label: 'Ek Bilgi', href: '#' }
  },
  {
    subtitle: 'Spor Araç',
    title: 'ROADSTER',
    image: '/images/carousel-roadster.jpg',
    primaryCta: { label: 'Güncellemeleri Al', href: '#' },
    secondaryCta: { label: 'Ek Bilgi', href: '#' },
    useRoadsterWordmark: true
  }
];

export const promoCards: PromoCard[] = [
  {
    title: 'Envanter',
    description: 'Teslime hazır Tesla araçları bul',
    image: '/images/promo-envanter.jpg',
    cta: { label: 'Envanteri Keşfedin', href: '#' }
  },
  {
    title: 'Tesla Shop',
    description: 'Araç aksesuarları ve Tesla markalı ürünler satın alın.',
    image: '/images/promo-shop.jpg',
    cta: { label: 'Şimdi satın al', href: '#' }
  }
];

export const energySlides: CarouselSlide[] = [
  {
    subtitle: 'Powerwall',
    title: 'Kesintiler Sırasında Işıklarınızı Açık Tutun',
    image: '/images/carousel-powerwall.jpg',
    primaryCta: { label: 'Ek Bilgi', href: '#' }
  },
  {
    subtitle: 'Megapack',
    title: 'Devasa Enerji Desteği İçin Devasa Bataryalar',
    image: '/images/carousel-megapack.jpg',
    primaryCta: { label: 'Ek Bilgi', href: '#' }
  }
];

export const footerLinks: FooterLink[] = [
  { label: 'Tesla © 2026', href: '#' },
  { label: 'Gizlilik ve Mevzuat', href: '#' },
  { label: 'Güncellemeleri Al', href: '#' },
  { label: 'Konumlar', href: '#' },
  { label: 'Öğren', href: '#' },
  { label: 'Bilgi Toplumu Hizmetleri', href: '#' }
];
