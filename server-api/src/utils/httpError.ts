/** Merkezi hata yakalayıcının durum koduna çevirdiği hata. */
export class HttpError extends Error {
  constructor(public readonly statusCode: number, name: string, message: string) {
    super(message);
    this.name = name;
  }
}

export const notFound = (what: string): HttpError => new HttpError(404, 'NotFound', `${what} bulunamadı`);
export const badRequest = (message: string): HttpError => new HttpError(400, 'ValidationError', message);
