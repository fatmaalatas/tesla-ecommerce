import cors from 'cors';
import express from 'express';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import campaignRouter from './routes/campaigns';
import categoryRouter from './routes/categories';
import collectionRouter from './routes/collections';
import contentRouter from './routes/content';
import productRouter from './routes/products';
import searchRouter from './routes/search';

export function createApp() {
  const app = express();

  // Katalog herkese açık ve salt okunurdur; varsayılan olarak yerel geliştirme adreslerine izin verilir.
  const extraOrigin = process.env.CORS_ORIGIN;
  app.use(cors({
    origin: [/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/, ...(extraOrigin ? [extraOrigin] : [])],
    methods: ['GET']
  }));

  app.get('/api/health', (_req, res) => {
    res.json({ success: true, data: { status: 'ok', service: 'tesla-ecommerce-api' } });
  });

  app.use('/api/products', productRouter);
  app.use('/api/categories', categoryRouter);
  app.use('/api/collections', collectionRouter);
  app.use('/api/campaigns', campaignRouter);
  app.use('/api/search', searchRouter);
  app.use('/api', contentRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
