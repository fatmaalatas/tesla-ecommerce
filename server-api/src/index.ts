import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import productRouter from './routes/products';
import categoryRouter from './routes/categories';

// .env dosyasını yükle (varsa)
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// CORS Yapılandırması
// Nuxt uygulaması varsayılan olarak 3000 portunda çalışır
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// JSON gövde ayrıştırıcı
app.use(express.json());

/**
 * Sağlık Kontrolü (Health Check)
 * @AGENTS.md kurallarına uygun formatta yanıt döner.
 */
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      service: 'tesla-ecommerce-api'
    }
  });
});

// Rotaları Mount Etme
app.use('/api/products', productRouter);
app.use('/api/categories', categoryRouter);

// 404 Yakalayıcı
app.use(notFoundHandler);

// Merkezi Hata Yakalayıcı (Express 5 otomatik async hata yakalamayı destekler)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`[server]: Tesla E-Ticaret API sunucusu http://localhost:${PORT} adresinde aktif.`);
});
