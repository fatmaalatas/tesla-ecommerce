<script setup lang="ts">
import type { PaginatedResponse, Product, Review } from '~~/types'

const route = useRoute()
const id = String(route.params.id)
const { fetchData } = useApi()
const catalog = useCatalogStore()
await callOnce('catalog', () => catalog.load().catch(() => undefined))
const { data, error, refresh } = await useAsyncData(`product:${id}`, async () => {
  const [product, reviews, related] = await Promise.all([
    fetchData<Product>(`/products/${id}`),
    fetchData<PaginatedResponse<Review>>(`/products/${id}/reviews`, { limit: 20 }),
    fetchData<Product[]>(`/products/${id}/related`)
  ])
  return { product, reviews: reviews.items, related }
})
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, message: 'Ürün bulunamadı', fatal: true })

const { isFavorite, toggleFavorite } = useFavorites()
const image = ref<string>()
useSeoMeta({
  title: () => data.value?.product.title ?? 'Ürün',
  description: () => data.value?.product.description,
  ogTitle: () => data.value?.product.title,
  ogDescription: () => data.value?.product.description,
  ogImage: () => data.value?.product.images[0]
})
</script>

<template>
  <div class="container">
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="!data" />
    <template v-else>
      <BreadcrumbNav :items="[{ label: 'Mağaza', to: '/shop' }, { label: catalog.categoryName(data.product.categoryId), to: `/category/${data.product.categoryId}` }, { label: data.product.title }]" />
      <div class="product">
        <ProductGallery :images="data.product.images" :title="data.product.title" :selected="image" />
        <div class="stack info">
          <NuxtLink :to="`/collection/${data.product.collectionId}`" class="text-link">{{ catalog.collectionName(data.product.collectionId) }}</NuxtLink>
          <h1 class="page-title">{{ data.product.title }}</h1>
          <RatingStars :value="data.product.rating" :count="data.product.reviewCount" />
          <PriceText :value="data.product.price" :original="data.product.originalPrice" large />
          <p>{{ data.product.description }}</p>
          <ProductPurchase :product="data.product" @color="image = $event" />
          <button type="button" class="text-link fav" @click="toggleFavorite(data.product)">{{ isFavorite(data.product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle' }}</button>
          <div>
            <AccordionItem title="Özellikler"><dl><div v-for="s in data.product.specs" :key="s.name"><dt>{{ s.name }}</dt><dd>{{ s.value }}</dd></div></dl></AccordionItem>
            <AccordionItem title="Kargo ve iade">10.000 TL üzeri standart kargo ücretsizdir. Ürünleri 14 gün içinde iade edebilirsiniz.</AccordionItem>
          </div>
        </div>
      </div>
      <ProductReviews :product="data.product" :reviews="data.reviews" />
      <section v-if="data.related.length" class="section"><h2 class="section-title related">Benzer ürünler</h2><ProductGrid :products="data.related" /></section>
    </template>
  </div>
</template>

<style scoped>
.product { display: grid; grid-template-columns: 1.3fr 1fr; gap: 48px; } .product > * { min-width: 0; } .info { align-content: start; } .fav { justify-self: start; }
dl div { display: flex; justify-content: space-between; padding: 6px 0; } .related { margin-bottom: 20px; }
@media (max-width: 860px) { .product { grid-template-columns: 1fr; gap: 24px; } }
</style>
