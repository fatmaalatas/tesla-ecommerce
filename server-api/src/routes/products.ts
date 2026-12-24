import { Router } from 'express';
import type { Request, Response } from 'express';
import { categories, collections, products, reviews } from '../data';
import { getRelated, queryProducts } from '../services/catalog';
import type { ApiResponse, PaginatedResponse, Product, ProductListResponse, Review } from '../types';
import { notFound } from '../utils/httpError';
import { getPageLimit, parseCatalogQuery } from '../utils/queryHelpers';

const router = Router();

type IdParams = { idOrSlug: string };

function findProduct(idOrSlug: string): Product {
  const product = products.find(p => p.id === idOrSlug || p.slug === idOrSlug);
  if (!product) throw notFound('Ürün');
  return product;
}

/** GET /api/products — filtreleme, sıralama, sayfalama */
router.get('/', (req: Request, res: Response<ApiResponse<ProductListResponse>>) => {
  res.json({ success: true, data: queryProducts(products, parseCatalogQuery(req.query), { categories, collections }) });
});

/** GET /api/products/featured — en çok satan ilk 8 ürün */
router.get('/featured', (_req: Request, res: Response<ApiResponse<Product[]>>) => {
  const featured = products.filter(p => p.isFeatured && p.inStock).sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99)).slice(0, 8);
  res.json({ success: true, data: featured });
});

/** GET /api/products/:idOrSlug — ürün detayı */
router.get('/:idOrSlug', (req: Request<IdParams>, res: Response<ApiResponse<Product>>) => {
  res.json({ success: true, data: findProduct(req.params.idOrSlug) });
});

/** GET /api/products/:idOrSlug/related — benzer ürünler */
router.get('/:idOrSlug/related', (req: Request<IdParams>, res: Response<ApiResponse<Product[]>>) => {
  res.json({ success: true, data: getRelated(products, findProduct(req.params.idOrSlug)) });
});

/** GET /api/products/:idOrSlug/reviews — örnek yorumlar, yeniden eskiye, sayfalı */
router.get('/:idOrSlug/reviews', (req: Request<IdParams>, res: Response<ApiResponse<PaginatedResponse<Review>>>) => {
  const product = findProduct(req.params.idOrSlug);
  const { page, limit } = getPageLimit(req.query.page, req.query.limit);
  const own = reviews.filter(r => r.productId === product.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const totalPages = Math.max(1, Math.ceil(own.length / limit));
  res.json({
    success: true,
    data: {
      items: own.slice((page - 1) * limit, page * limit),
      total: own.length, page, limit, totalPages,
      hasNext: page < totalPages, hasPrev: page > 1
    }
  });
});

export default router;
