import { Request, Response, NextFunction } from 'express';

/**
 * types/index.ts içindeki ApiResponse arayüzü ile uyumlu yerel tanım.
 * Dış klasör bağımlılığını minimize etmek için burada da tanımlanmıştır.
 */
interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  statusCode?: number;
}

/**
 * Özel Hata Arayüzü
 */
interface AppError extends Error {
  statusCode?: number;
}

/**
 * Merkezi Hata Yakalayıcı
 */
export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = 500;
  let message = 'Dahili Sunucu Hatası';
  let errorName = 'ServerError';

  if (err instanceof Error) {
    errorName = err.name;
    message = err.message;
    if ('statusCode' in err && typeof (err as AppError).statusCode === 'number') {
      statusCode = (err as AppError).statusCode as number;
    }
  }

  const response: ApiResponse<null> = {
    success: false,
    error: errorName,
    message: message,
    statusCode: statusCode
  };

  res.status(statusCode).json(response);
};

/**
 * 404 Bulunamadı Yakalayıcı
 */
export const notFoundHandler = (req: Request, res: Response) => {
  const response: ApiResponse<null> = {
    success: false,
    error: 'NotFound',
    message: `${req.originalUrl} - Kaynak Bulunamadı`,
    statusCode: 404
  };

  res.status(404).json(response);
};
