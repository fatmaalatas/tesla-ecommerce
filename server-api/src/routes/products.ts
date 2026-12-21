import { Router, Request, Response } from 'express';
import { products as initialProducts, reviews as initialReviews } from '../data';
import { Product, Review, ApiResponse, PaginatedResponse, ProductSortOption } from '../types';
import { getStringQuery, getNumberQuery, getBooleanQuery, getPageLimit } from '../utils/queryHelpers';

const router = Router();

// Bellek içi veriler (Mutable)
let products = [...initialProducts];
let reviews = [...initialReviews];

/**
 * GET /featured
 * Öne çıkan veya en yüksek puanlı ilk 8 ürün.
 */
router.get('/featured', (_req: Request, res: Response<ApiResponse<Product[]>>) => {
  const featured = products
    .filter(p => p.isFeatured)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  res.json({ success: true, data: featured });
});

/**
 * GET /
 * Filtreleme, sıralama ve sayfalama destekli ürün listesi.
 */
router.get('/', (req: Request, res: Response<ApiResponse<PaginatedResponse<Product>>>) => {
  const category = getStringQuery(req.query.category);
  const collection = getStringQuery(req.query.collection);
  const search = getStringQuery(req.query.search)?.toLowerCase();
  const minPrice = getNumberQuery(req.query.minPrice);
  const maxPrice = getNumberQuery(req.query.maxPrice);
  const inStock = getBooleanQuery(req.query.inStock);
  const sort = (getStringQuery(req.query.sort) || 'popular') as ProductSortOption;
  const { page, limit } = getPageLimit(req.query.page, req.query.limit);

  let filtered = products.filter(p => {
    if (category && p.categoryId !== category) return false;
    if (collection && p.collectionId !== collection) return false;
    if (inStock !== undefined && p.inStock !== inStock) return false;
    if (minPrice !== undefined && p.price < minPrice) return false;
    if (maxPrice !== undefined && p.price > maxPrice) return false;
    if (search && !(p.title.toLowerCase().includes(search) || p.description.toLowerCase().includes(search))) return false;
    return true;
  });

  // Sıralama
  filtered.sort((a, b) => {
    switch (sort) {
      case 'price_asc': return a.price - b.price;
      case 'price_desc': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'newest': return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'popular':
      default:
        return b.reviewCount - a.reviewCount;
    }
  });

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);

  res.json({
    success: true,
    data: {
      items,
      total,
      page,
      limit,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1
    }
  });
});

/**
 * GET /:idOrSlug
 * Ürünü ID veya Slug ile bulma.
 */
router.get('/:idOrSlug', (req: Request, res: Response<ApiResponse<Product>>) => {
  const { idOrSlug } = req.params;

  if (typeof idOrSlug !== 'string') {
    return res.status(400).json({ success: false, error: 'ValidationError', message: 'Geçersiz parametre formatı' });
  }

  const product = products.find(p => p.id === idOrSlug || p.slug === idOrSlug);

  if (!product) {
    return res.status(404).json({ success: false, error: 'NotFound', message: 'Ürün bulunamadı' });
  }

  res.json({ success: true, data: product });
});

/**
 * GET /:id/reviews
 * Ürüne ait yorumlar.
 */
router.get('/:id/reviews', (req: Request, res: Response<ApiResponse<Review[]>>) => {
  const { id } = req.params;

  if (typeof id !== 'string') {
    return res.status(400).json({ success: false, error: 'ValidationError', message: 'Geçersiz ürün ID formatı' });
  }

  const productReviews = reviews.filter(r => r.productId === id);
  res.json({ success: true, data: productReviews });
});

/**
 * POST /:id/reviews
 * Yeni yorum ekleme.
 */
router.post('/:id/reviews', (req: Request, res: Response<ApiResponse<Review>>) => {
  const { id } = req.params;

  if (typeof id !== 'string') {
    return res.status(400).json({ success: false, error: 'ValidationError', message: 'Geçersiz ürün ID formatı' });
  }

  const { rating, title, comment, userName, userId } = req.body;

  if (!rating || !title || !comment || !userName || !userId) {
    return res.status(400).json({ success: false, error: 'ValidationError', message: 'Eksik alanlar var' });
  }

  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ success: false, error: 'NotFound', message: 'Ürün bulunamadı' });
  }

  const newReview: Review = {
    id: `rev-${Date.now()}`,
    productId: product.id,
    userId,
    userName,
    rating: Number(rating),
    title,
    comment,
    verifiedPurchase: true,
    createdAt: new Date().toISOString()
  };

  reviews.push(newReview);

  // Ürün istatistiklerini güncelle (Opsiyonel ama iyi olur)
  const productIndex = products.indexOf(product);
  if (productIndex !== -1) {
    const p = products[productIndex];
    const newReviewCount = p.reviewCount + 1;
    const newRating = (p.rating * p.reviewCount + newReview.rating) / newReviewCount;
    products[productIndex] = { ...p, rating: newRating, reviewCount: newReviewCount };
  }

  res.status(201).json({ success: true, data: newReview });
});

export default router;
