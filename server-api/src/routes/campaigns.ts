import { Router } from 'express';
import type { Request, Response } from 'express';
import { getCampaigns } from '../data';
import type { ApiResponse, Campaign } from '../types';
import { notFound } from '../utils/httpError';
import { getBooleanQuery } from '../utils/queryHelpers';

const router = Router();

/** GET /api/campaigns?active=true */
router.get('/', (req: Request, res: Response<ApiResponse<Campaign[]>>) => {
  const active = getBooleanQuery(req.query.active);
  res.json({ success: true, data: getCampaigns().filter(c => active === undefined || c.isActive === active) });
});

/** GET /api/campaigns/:slug */
router.get('/:slug', (req: Request<{ slug: string }>, res: Response<ApiResponse<Campaign>>) => {
  const campaign = getCampaigns().find(c => c.slug === req.params.slug);
  if (!campaign) throw notFound('Kampanya');
  res.json({ success: true, data: campaign });
});

export default router;
