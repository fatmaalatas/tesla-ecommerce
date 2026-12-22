import { Router } from 'express';
import type { Request, Response } from 'express';
import { categories } from '../data';
import type { ApiResponse, Category } from '../types';
import { notFound } from '../utils/httpError';

const router = Router();

/** GET /api/categories */
router.get('/', (_req: Request, res: Response<ApiResponse<Category[]>>) => {
  res.json({ success: true, data: categories });
});

/** GET /api/categories/:slug */
router.get('/:slug', (req: Request<{ slug: string }>, res: Response<ApiResponse<Category>>) => {
  const category = categories.find(c => c.slug === req.params.slug);
  if (!category) throw notFound('Kategori');
  res.json({ success: true, data: category });
});

export default router;
