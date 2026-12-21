import { defineStore } from 'pinia'
import { ref } from 'vue'
import type {
  Product,
  Category,
  Collection,
  Banner,
  Campaign,
  Review,
  PaginatedResponse,
  CatalogFilterParams
} from '~~/types'

export const useProductStore = defineStore('product', () => {
  const { get, post } = useApi()

  // State
  const products = ref<Product[]>([])
  const featuredProducts = ref<Product[]>([])
  const categories = ref<Category[]>([])
  const collections = ref<Collection[]>([])
  const banners = ref<Banner[]>([])
  const campaigns = ref<Campaign[]>([])
  const selectedProduct = ref<Product | null>(null)
  const reviews = ref<Review[]>([])
  
  const pagination = ref<PaginatedResponse<Product>>({
    items: [],
    total: 0,
    page: 1,
    limit: 12,
    totalPages: 1,
    hasNext: false,
    hasPrev: false,
  })

  const filters = ref<CatalogFilterParams>({})
  const isLoading = ref<boolean>(false)
  const error = ref<string | null>(null)

  // Actions
  async function fetchProducts(params?: CatalogFilterParams) {
    isLoading.value = true
    error.value = null

    if (params) {
      filters.value = { ...filters.value, ...params }
    }

    const response = await get<PaginatedResponse<Product>>('/products', {
      query: filters.value,
    })

    if (response.success && response.data) {
      pagination.value = response.data
      products.value = response.data.items
    } else {
      error.value = response.error || 'Ürünler yüklenirken bir hata oluştu.'
    }

    isLoading.value = false
  }

  async function fetchFeaturedProducts() {
    isLoading.value = true
    error.value = null

    const response = await get<Product[]>('/products/featured')

    if (response.success && response.data) {
      featuredProducts.value = response.data
    } else {
      error.value = response.error || 'Öne çıkan ürünler yüklenirken bir hata oluştu.'
    }

    isLoading.value = false
  }

  async function fetchProductBySlug(idOrSlug: string) {
    isLoading.value = true
    error.value = null
    selectedProduct.value = null

    const response = await get<Product>(`/products/${idOrSlug}`)

    if (response.success && response.data) {
      selectedProduct.value = response.data
    } else {
      error.value = response.error || 'Ürün detayları getirilemedi.'
    }

    isLoading.value = false
  }

  async function fetchCategories() {
    isLoading.value = true
    error.value = null

    const response = await get<Category[]>('/categories')

    if (response.success && response.data) {
      categories.value = response.data
    } else {
      error.value = response.error || 'Kategoriler yüklenirken bir hata oluştu.'
    }

    isLoading.value = false
  }

  async function fetchCatalogMeta() {
    isLoading.value = true
    error.value = null

    const response = await get<{
      collections: Collection[]
      banners: Banner[]
      campaigns: Campaign[]
    }>('/categories/meta')

    if (response.success && response.data) {
      collections.value = response.data.collections
      banners.value = response.data.banners
      campaigns.value = response.data.campaigns
    } else {
      error.value = response.error || 'Katalog verileri yüklenirken bir hata oluştu.'
    }

    isLoading.value = false
  }

  async function fetchReviews(productId: string) {
    isLoading.value = true
    error.value = null

    const response = await get<Review[]>(`/products/${productId}/reviews`)

    if (response.success && response.data) {
      reviews.value = response.data
    } else {
      error.value = response.error || 'Ürün yorumları yüklenirken bir hata oluştu.'
    }

    isLoading.value = false
  }

  async function addProductReview(
    productId: string,
    reviewData: {
      rating: number
      title: string
      comment: string
      userName: string
      userId: string
    }
  ) {
    isLoading.value = true
    error.value = null

    const response = await post<Review>(`/products/${productId}/reviews`, reviewData)

    if (response.success && response.data) {
      reviews.value.unshift(response.data)
      if (selectedProduct.value && selectedProduct.value.id === productId) {
        selectedProduct.value.reviewCount += 1
        selectedProduct.value.rating =
          (selectedProduct.value.rating * (selectedProduct.value.reviewCount - 1) +
            reviewData.rating) /
          selectedProduct.value.reviewCount
      }
    } else {
      error.value = response.error || 'Yorum eklenirken bir hata oluştu.'
    }

    isLoading.value = false
    return response
  }

  return {
    products,
    featuredProducts,
    categories,
    collections,
    banners,
    campaigns,
    selectedProduct,
    reviews,
    pagination,
    filters,
    isLoading,
    error,
    fetchProducts,
    fetchFeaturedProducts,
    fetchProductBySlug,
    fetchCategories,
    fetchCatalogMeta,
    fetchReviews,
    addProductReview,
  }
})
