import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type {
  Banner, Campaign, Category, Collection, Product, Review, ServicePartner, StoreLocation, Vehicle
} from '../types';

/** Katalog kaynağı yerel .json dosyalarıdır; sunucu açılırken bir kez okunur. */
function readJson<T>(name: string): T {
  return JSON.parse(readFileSync(join(__dirname, `${name}.json`), 'utf8')) as T;
}

export const products = readJson<Product[]>('products');
export const categories = readJson<Category[]>('categories');
export const collections = readJson<Collection[]>('collections');
export const reviews = readJson<Review[]>('reviews');
export const banners = readJson<Banner[]>('banners');
export const vehicles = readJson<Vehicle[]>('vehicles');
export const locations = readJson<StoreLocation[]>('locations');
export const partners = readJson<ServicePartner[]>('partners');

type CampaignRecord = Omit<Campaign, 'isActive'>;
const campaignRecords = readJson<CampaignRecord[]>('campaigns');

/** Kampanyanın etkinliği dosyada tutulmaz, istek anındaki tarihe göre hesaplanır. */
export function getCampaigns(now: Date = new Date()): Campaign[] {
  return campaignRecords.map(c => ({
    ...c,
    isActive: new Date(c.startDate) <= now && now <= new Date(c.endDate)
  }));
}
