import type {
  CatalogFacets, CatalogFilterParams, Category, Collection, FacetOption,
  Product, ProductListResponse, ProductSortOption, SearchSuggestion
} from '../types';

export const SORT_OPTIONS: readonly ProductSortOption[] = [
  'popular', 'newest', 'price_asc', 'price_desc', 'rating'
];

/** Türkçe büyük/küçük harf ve aksan farklarını yok sayar: "ŞARJ" = "sarj". */
export function normalizeText(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function matchesSearch(product: Product, search: string): boolean {
  const haystack = normalizeText([product.title, product.description, ...product.tags].join(' '));
  return normalizeText(search).split(/\s+/).filter(Boolean).every(word => haystack.includes(word));
}

const splitIds = (value?: string): string[] => value?.split(',').filter(Boolean) ?? [];

const comparators: Record<ProductSortOption, (a: Product, b: Product) => number> = {
  popular: (a, b) => Number(b.isFeatured ?? false) - Number(a.isFeatured ?? false) || b.reviewCount - a.reviewCount,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  price_asc: (a, b) => a.price - b.price,
  price_desc: (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
};

function countBy(items: Product[], key: 'categoryId' | 'collectionId', names: Array<Category | Collection>): FacetOption[] {
  return names
    .map(n => ({ id: n.id, name: n.name, count: items.filter(p => p[key] === n.id).length }))
    .filter(option => option.count > 0);
}

export function queryProducts(
  all: Product[],
  params: CatalogFilterParams,
  names: { categories: Category[]; collections: Collection[] }
): ProductListResponse {
  const categoryIds = splitIds(params.category);
  const collectionIds = splitIds(params.collection);

  const matchesOther = (p: Product): boolean =>
    !(params.inStock && !p.inStock)
    && !(params.discounted && !p.originalPrice)
    && !(params.search && !matchesSearch(p, params.search));
  const matchesPrice = (p: Product): boolean =>
    (params.minPrice === undefined || p.price >= params.minPrice)
    && (params.maxPrice === undefined || p.price <= params.maxPrice);
  const matchesCategory = (p: Product): boolean => !categoryIds.length || categoryIds.includes(p.categoryId);
  const matchesCollection = (p: Product): boolean => !collectionIds.length || collectionIds.includes(p.collectionId);

  const base = all.filter(matchesOther);
  // Her filtre grubunun sayıları, o grubun kendi seçimi hariç tutularak hesaplanır.
  const inBoth = base.filter(p => matchesCategory(p) && matchesCollection(p));
  const prices = inBoth.map(p => p.price);
  const facets: CatalogFacets = {
    categories: countBy(base.filter(p => matchesCollection(p) && matchesPrice(p)), 'categoryId', names.categories),
    collections: countBy(base.filter(p => matchesCategory(p) && matchesPrice(p)), 'collectionId', names.collections),
    minPrice: prices.length ? Math.min(...prices) : 0,
    maxPrice: prices.length ? Math.max(...prices) : 0
  };

  const sorted = inBoth.filter(matchesPrice).sort(comparators[params.sort ?? 'popular']);
  const limit = params.limit ?? 12;
  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(params.page ?? 1, totalPages);

  return {
    items: sorted.slice((page - 1) * limit, page * limit),
    total, page, limit, totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
    facets
  };
}

/** Aynı seri 2, aynı kategori 1 puan; eşitlikte yüksek puanlı ürün öne geçer. */
export function getRelated(all: Product[], product: Product, limit = 4): Product[] {
  const score = (p: Product): number =>
    (p.collectionId === product.collectionId ? 2 : 0) + (p.categoryId === product.categoryId ? 1 : 0);
  return all
    .filter(p => p.id !== product.id && score(p) > 0)
    .sort((a, b) => score(b) - score(a) || b.rating - a.rating)
    .slice(0, limit);
}

export function getSuggestions(
  query: string, products: Product[], categories: Category[], collections: Collection[], limit = 6
): SearchSuggestion[] {
  const q = normalizeText(query.trim());
  if (q.length < 2) return [];
  const has = (name: string): boolean => normalizeText(name).includes(q);
  return [
    ...categories.filter(c => has(c.name)).map(c => ({ type: 'category' as const, label: c.name, href: `/category/${c.slug}` })),
    ...collections.filter(c => has(c.name)).map(c => ({ type: 'collection' as const, label: c.name, href: `/collection/${c.slug}` })),
    ...products.filter(p => has(p.title)).map(p => ({ type: 'product' as const, label: p.title, href: `/product/${p.slug}` }))
  ].slice(0, limit);
}
