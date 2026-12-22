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
      <BreadcrumbNav :items="[{ label: 'Shop', to: '/shop' }, { label: catalog.categoryName(data.product.categoryId), to: `/category/${data.product.categoryId}` }, { label: data.product.title }]" />
      <div class="product">
        <ProductGallery :images="data.product.images" :title="data.product.title" :selected="image" />
        <div class="stack info">
          <div>
            <h1>{{ data.product.title }}</h1>
            <PriceText :value="data.product.price" :original="data.product.originalPrice" large />
            <RatingStars :value="data.product.rating" :count="data.product.reviewCount" />
          </div>
          <ProductPurchase :product="data.product" @color="image = $event" />
          <button type="button" class="text-link fav" @click="toggleFavorite(data.product)">{{ isFavorite(data.product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle' }}</button>
          <section class="about">
            <h2>Açıklama</h2>
            <p>{{ data.product.description }}</p>
            <p>Özellikler:</p>
            <ul><li v-for="s in data.product.specs" :key="s.name">{{ s.name }}: {{ s.value }}</li></ul>
            <p><NuxtLink :to="`/collection/${data.product.collectionId}`">{{ catalog.collectionName(data.product.collectionId) }} serisindeki diğer ürünler</NuxtLink></p>
          </section>
          <AccordionItem title="Kargo ve iade">10.000 TL üzeri standart kargo ücretsizdir. Ürünleri 14 gün içinde iade edebilirsiniz.</AccordionItem>
        </div>
      </div>
      <ProductReviews :product="data.product" :reviews="data.reviews" />
      <section v-if="data.related.length" class="section"><h2 class="related">Önerilen Ürünler</h2><ProductGrid :products="data.related.slice(0, 3)" :columns="3" /></section>
    </template>
  </div>
</template>

<style scoped>
.product { display: grid; grid-template-columns: minmax(0, 874fr) minmax(0, 399fr); gap: 48px; } .info { align-content: start; gap: 20px; } .fav { justify-self: start; }
h1 { font-size: 32px; font-weight: 500; line-height: 40px; letter-spacing: -0.015em; } .info > div:first-child { display: grid; gap: 4px; }
.about { display: grid; gap: 12px; margin-top: 12px; font-size: 14px; line-height: 20px; color: var(--color-text-secondary); } .about h2 { font-size: 14px; line-height: 20px; color: var(--color-ink); letter-spacing: 0; } .about ul { padding-left: 24px; } .about a { color: inherit; font-weight: 500; text-underline-offset: 3px; }
.related { margin-bottom: 32px; font-size: 28px; line-height: 1; }
@media (max-width: 860px) { .product { grid-template-columns: minmax(0, 1fr); gap: 24px; } }
</style>
