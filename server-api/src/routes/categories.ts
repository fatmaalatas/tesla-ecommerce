import { Router, Request, Response } from 'express';
import { categories, collections, banners, campaigns } from '../data';
import { Category, Collection, Banner, Campaign, ApiResponse } from '../types';

const router = Router();

/**
 * GET /
 * Tüm kategoriler.
 */
router.get('/', (_req: Request, res: Response<ApiResponse<Category[]>>) => {
  res.json({ success: true, data: categories });
});

/**
 * GET /meta
 * Koleksiyonlar, bannerlar ve kampanyalar gibi meta veriler.
 */
router.get('/meta', (_req: Request, res: Response<ApiResponse<{
  collections: Collection[];
  banners: Banner[];
  campaigns: Campaign[];
}>>) => {
  res.json({
    success: true,
    data: {
      collections,
      banners,
      campaigns
    }
  });
});

/**
 * GET /:slug
 * Kategoriyi slug ile bulma.
 */
router.get('/:slug', (req: Request, res: Response<ApiResponse<Category>>) => {
  const { slug } = req.params;
  const category = categories.find(c => c.slug === slug);

  if (!category) {
    return res.status(404).json({ success: false, error: 'NotFound', message: 'Kategori bulunamadı' });
  }

  res.json({ success: true, data: category });
});

export default router;
