import { Router } from 'express';
import type { Request, Response } from 'express';
import { banners, locations, partners, vehicles } from '../data';
import type { ApiResponse, Banner, ServicePartner, StoreLocation, Vehicle } from '../types';
import { notFound } from '../utils/httpError';
import { getStringQuery } from '../utils/queryHelpers';

const router = Router();

/** GET /api/banners?position=hero */
router.get('/banners', (req: Request, res: Response<ApiResponse<Banner[]>>) => {
  const position = getStringQuery(req.query.position);
  const data = banners
    .filter(b => b.isActive && (!position || b.position === position))
    .sort((a, b) => a.order - b.order);
  res.json({ success: true, data });
});

/** GET /api/vehicles?kind=vehicle */
router.get('/vehicles', (req: Request, res: Response<ApiResponse<Vehicle[]>>) => {
  const kind = getStringQuery(req.query.kind);
  res.json({ success: true, data: vehicles.filter(v => !kind || v.kind === kind) });
});

/** GET /api/vehicles/:slug */
router.get('/vehicles/:slug', (req: Request<{ slug: string }>, res: Response<ApiResponse<Vehicle>>) => {
  const vehicle = vehicles.find(v => v.slug === req.params.slug);
  if (!vehicle) throw notFound('Model');
  res.json({ success: true, data: vehicle });
});

/** GET /api/locations?type=store&city=Ankara */
router.get('/locations', (req: Request, res: Response<ApiResponse<StoreLocation[]>>) => {
  const type = getStringQuery(req.query.type);
  const city = getStringQuery(req.query.city);
  res.json({ success: true, data: locations.filter(l => (!type || l.type === type) && (!city || l.city === city)) });
});

/** GET /api/partners?kind=body&city=İzmir — `body`, kaporta merkezleri ile atölyelerin ikisini de verir. */
router.get('/partners', (req: Request, res: Response<ApiResponse<ServicePartner[]>>) => {
  const kind = getStringQuery(req.query.kind);
  const city = getStringQuery(req.query.city);
  res.json({ success: true, data: partners.filter(p => (!kind || p.kind.startsWith(kind)) && (!city || p.city === city)) });
});

export default router;
