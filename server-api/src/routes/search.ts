import { Router } from 'express';
import type { Request, Response } from 'express';
import { categories, collections, products } from '../data';
import { getSuggestions, queryProducts } from '../services/catalog';
import type { ApiResponse, ProductListResponse, SearchSuggestion } from '../types';
import { badRequest } from '../utils/httpError';
import { getStringQuery, parseCatalogQuery } from '../utils/queryHelpers';

const router = Router();

/** GET /api/search?q= — ürün listesiyle aynı filtreleri destekler */
router.get('/', (req: Request, res: Response<ApiResponse<ProductListResponse>>) => {
  const params = parseCatalogQuery(req.query);
  if (!params.search?.trim()) throw badRequest('q parametresi zorunludur');
  res.json({ success: true, data: queryProducts(products, params, { categories, collections }) });
});

/** GET /api/search/suggestions?q= — arama kutusu önerileri */
router.get('/suggestions', (req: Request, res: Response<ApiResponse<SearchSuggestion[]>>) => {
  res.json({ success: true, data: getSuggestions(getStringQuery(req.query.q) ?? '', products, categories, collections) });
});

export default router;
