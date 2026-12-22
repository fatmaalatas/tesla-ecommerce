import type { CatalogFilterParams, ProductSortOption } from '../types';
import { SORT_OPTIONS } from '../services/catalog';
import { badRequest } from './httpError';

/**
 * Express Query ve Params değerlerinden güvenli tip okuması yapan yardımcılar.
 * 'any' kullanımı kesinlikle yasaktır.
 */

export const getStringQuery = (value: unknown): string | undefined => {
  if (typeof value === 'string') return value;
  return undefined;
};

export const getNumberQuery = (value: unknown): number | undefined => {
  if (typeof value === 'string') {
    const parsed = parseFloat(value);
    return isNaN(parsed) ? undefined : parsed;
  }
  if (typeof value === 'number') return value;
  return undefined;
};

export const getBooleanQuery = (value: unknown): boolean | undefined => {
  if (typeof value === 'string') {
    if (value.toLowerCase() === 'true') return true;
    if (value.toLowerCase() === 'false') return false;
  }
  if (typeof value === 'boolean') return value;
  return undefined;
};

export const getPageLimit = (pageVal: unknown, limitVal: unknown) => {
  const page = Math.max(1, Math.floor(getNumberQuery(pageVal) || 1));
  const limit = Math.max(1, Math.min(100, Math.floor(getNumberQuery(limitVal) || 12)));
  return { page, limit };
};

/** Ürün listesi uçlarının ortak sorgu parametrelerini doğrular ve tipler. */
export const parseCatalogQuery = (query: Record<string, unknown>): CatalogFilterParams => {
  const sort = getStringQuery(query.sort);
  if (sort !== undefined && !(SORT_OPTIONS as readonly string[]).includes(sort)) {
    throw badRequest(`Geçersiz sıralama: ${sort}. Geçerli değerler: ${SORT_OPTIONS.join(', ')}`);
  }
  for (const key of ['minPrice', 'maxPrice', 'page', 'limit']) {
    if (query[key] !== undefined && query[key] !== '' && getNumberQuery(query[key]) === undefined) {
      throw badRequest(`${key} sayı olmalıdır`);
    }
  }
  return {
    category: getStringQuery(query.category),
    collection: getStringQuery(query.collection),
    search: getStringQuery(query.search) ?? getStringQuery(query.q),
    minPrice: getNumberQuery(query.minPrice),
    maxPrice: getNumberQuery(query.maxPrice),
    inStock: getBooleanQuery(query.inStock),
    discounted: getBooleanQuery(query.discounted),
    sort: sort as ProductSortOption | undefined,
    ...getPageLimit(query.page, query.limit)
  };
};
