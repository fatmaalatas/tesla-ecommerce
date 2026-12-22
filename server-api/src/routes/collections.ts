import { Router } from 'express';
import type { Request, Response } from 'express';
import { collections } from '../data';
import type { ApiResponse, Collection } from '../types';
import { notFound } from '../utils/httpError';

const router = Router();

/** GET /api/collections — marka/seri listesi */
router.get('/', (_req: Request, res: Response<ApiResponse<Collection[]>>) => {
  res.json({ success: true, data: collections });
});

/** GET /api/collections/:slug */
router.get('/:slug', (req: Request<{ slug: string }>, res: Response<ApiResponse<Collection>>) => {
  const collection = collections.find(c => c.slug === req.params.slug);
  if (!collection) throw notFound('Seri');
  res.json({ success: true, data: collection });
});

export default router;
