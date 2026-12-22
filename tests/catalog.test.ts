import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { getRelated, getSuggestions, normalizeText, queryProducts } from '../server-api/src/services/catalog'
import type { Category, Collection, Product } from '../types'

const read = <T>(name: string): T => JSON.parse(readFileSync(new URL(`../server-api/src/data/${name}.json`, import.meta.url), 'utf8')) as T
const products = read<Product[]>('products')
const names = { categories: read<Category[]>('categories'), collections: read<Collection[]>('collections') }

describe('katalog verisi', () => {
  it('ödevin alt sınırlarını karşılar', () => {
    expect(products.length).toBeGreaterThanOrEqual(100)
    expect(names.categories.length).toBeGreaterThanOrEqual(10)
    expect(names.collections.length).toBeGreaterThanOrEqual(8)
  })
  it('her ürün var olan bir kategori ve seriye bağlıdır', () => {
    for (const p of products) {
      expect(names.categories.some(c => c.id === p.categoryId)).toBe(true)
      expect(names.collections.some(c => c.id === p.collectionId)).toBe(true)
    }
  })
})

describe('queryProducts', () => {
  it('kategori ve fiyat filtresini birlikte uygular', () => {
    const { items } = queryProducts(products, { category: 'apparel', maxPrice: 1000, limit: 100 }, names)
    expect(items.length).toBeGreaterThan(0)
    expect(items.every(p => p.categoryId === 'apparel' && p.price <= 1000)).toBe(true)
  })
  it('artan fiyata göre sıralar', () => {
    const prices = queryProducts(products, { sort: 'price_asc', limit: 100 }, names).items.map(p => p.price)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
  })
  it('sayfalar çakışmaz ve taşan sayfa son sayfaya çekilir', () => {
    const first = queryProducts(products, { page: 1, limit: 12 }, names)
    const second = queryProducts(products, { page: 2, limit: 12 }, names)
    expect(first.items.some(p => second.items.includes(p))).toBe(false)
    expect(queryProducts(products, { page: 999, limit: 12 }, names).page).toBe(first.totalPages)
  })
  it('kategori sayıları kendi seçimini yok sayar', () => {
    const { facets } = queryProducts(products, { category: 'apparel' }, names)
    expect(facets.categories.length).toBe(names.categories.length)
  })
})

describe('arama', () => {
  it('Türkçe harfleri sadeleştirir', () => {
    expect(normalizeText('ŞARJ Işığı İÇİN')).toBe('sarj isigi icin')
  })
  it('kısa sorguda öneri vermez', () => {
    expect(getSuggestions('a', products, names.categories, names.collections)).toEqual([])
  })
  it('benzer ürünler kendisini içermez', () => {
    const product = products[0]!
    expect(getRelated(products, product).some(p => p.id === product.id)).toBe(false)
  })
})
