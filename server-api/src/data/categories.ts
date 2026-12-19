import { Category, Collection, Banner, Campaign } from '../types';

export const categories: Category[] = [
  {
    id: 'charging',
    name: 'Charging',
    slug: 'charging',
    description: 'Home and on-the-go charging solutions.',
    image: 'https://placehold.co/800x600/111111/FFFFFF?text=Charging',
    icon: 'lightning-bolt',
    productCount: 12,
    featured: true
  },
  {
    id: 'vehicle-accessories',
    name: 'Vehicle Accessories',
    slug: 'vehicle-accessories',
    description: 'Interior and exterior accessories for your Tesla.',
    image: 'https://placehold.co/800x600/111111/FFFFFF?text=Vehicle+Accessories',
    icon: 'car',
    productCount: 45
  },
  {
    id: 'apparel',
    name: 'Apparel',
    slug: 'apparel',
    description: 'Tesla branded clothing for men, women and kids.',
    image: 'https://placehold.co/800x600/111111/FFFFFF?text=Apparel',
    icon: 'tshirt',
    productCount: 28,
    featured: true
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle',
    slug: 'lifestyle',
    description: 'Tesla inspired home and office products.',
    image: 'https://placehold.co/800x600/111111/FFFFFF?text=Lifestyle',
    icon: 'gift',
    productCount: 15
  },
  {
    id: 'model-s',
    name: 'Model S Accessories',
    slug: 'model-s-accessories',
    description: 'Custom fit accessories for Model S.',
    image: 'https://placehold.co/800x600/111111/FFFFFF?text=Model+S',
    productCount: 10
  },
  {
    id: 'model-3',
    name: 'Model 3 Accessories',
    slug: 'model-3-accessories',
    description: 'Custom fit accessories for Model 3.',
    image: 'https://placehold.co/800x600/111111/FFFFFF?text=Model+3',
    productCount: 15
  },
  {
    id: 'model-x',
    name: 'Model X Accessories',
    slug: 'model-x-accessories',
    description: 'Custom fit accessories for Model X.',
    image: 'https://placehold.co/800x600/111111/FFFFFF?text=Model+X',
    productCount: 10
  },
  {
    id: 'model-y',
    name: 'Model Y Accessories',
    slug: 'model-y-accessories',
    description: 'Custom fit accessories for Model Y.',
    image: 'https://placehold.co/800x600/111111/FFFFFF?text=Model+Y',
    productCount: 15
  },
  {
    id: 'cybertruck',
    name: 'Cybertruck Accessories',
    slug: 'cybertruck-accessories',
    description: 'Rugged accessories for Cybertruck.',
    image: 'https://placehold.co/800x600/111111/FFFFFF?text=Cybertruck',
    productCount: 8,
    featured: true
  }
];

export const collections: Collection[] = [
  {
    id: 'tesla-energy',
    name: 'Tesla Energy',
    slug: 'tesla-energy',
    description: 'Powerwall, solar and more.',
    bannerImage: 'https://placehold.co/1920x600/111111/FFFFFF?text=Tesla+Energy',
    productCount: 5
  },
  {
    id: 'best-sellers',
    name: 'Best Sellers',
    slug: 'best-sellers',
    description: 'Our most popular products.',
    bannerImage: 'https://placehold.co/1920x600/111111/FFFFFF?text=Best+Sellers',
    productCount: 20,
    featured: true
  }
];

export const banners: Banner[] = [
  {
    id: 'hero-1',
    title: 'Wall Connector',
    subtitle: 'The fastest way to charge at home.',
    ctaText: 'Shop Now',
    ctaLink: '/product/wall-connector',
    imageUrl: 'https://placehold.co/1920x800/111111/FFFFFF?text=Wall+Connector+Hero',
    position: 'hero',
    order: 1,
    isActive: true
  }
];

export const campaigns: Campaign[] = [
  {
    id: 'summer-sale',
    title: 'Summer Sale',
    slug: 'summer-sale',
    description: '20% off all apparel.',
    discountType: 'percentage',
    discountValue: 20,
    code: 'SUMMER20',
    startDate: '2026-06-01T00:00:00Z',
    endDate: '2026-08-31T23:59:59Z',
    isActive: true
  }
];
