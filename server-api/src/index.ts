import dotenv from 'dotenv';
import { createApp } from './app';

dotenv.config({ quiet: true });

const port = Number(process.env.PORT) || 3001;

createApp().listen(port, () => {
  console.log(`[api] Katalog API'si http://localhost:${port}/api adresinde çalışıyor`);
});
