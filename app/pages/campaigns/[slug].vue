<script setup lang="ts">
import type { Campaign } from '~~/types'

const catalog = useCatalogStore()
await callOnce('catalog', () => catalog.load().catch(() => undefined))
const slug = String(useRoute().params.slug)
const { fetchData } = useApi()
const { data: campaign, error: campaignError } = await useAsyncData(`campaign:${slug}`, () => fetchData<Campaign>(`/campaigns/${slug}`))
if (campaignError.value?.statusCode === 404) throw createError({ statusCode: 404, message: 'Kampanya bulunamadı', fatal: true })

useSeoMeta({ title: () => campaign.value?.title ?? 'Kampanya', description: () => campaign.value?.description, ogTitle: () => campaign.value?.title, ogDescription: () => campaign.value?.description })
const { data, status, error, refresh, query, update, clear } = await useProducts(`campaign-${slug}`, () => campaign.value?.categoryId ? { category: campaign.value.categoryId } : {})
</script>

<template>
  <div class="container">
    <BreadcrumbNav :items="[{ label: 'Kampanyalar', to: '/campaigns' }, { label: campaign?.title ?? 'Kampanya' }]" />
    <h1 class="page-title">{{ campaign?.title }}</h1>
    <p class="page-lead">{{ campaign?.description }}</p>
    <p v-if="campaign?.isActive">Sepette <strong>{{ campaign.code }}</strong> kodunu kullanın.</p>
    <p v-else-if="campaign" class="form-error">Bu kampanya sona erdi.</p>
    <ProductListing :data="data" :pending="status === 'pending'" :failed="Boolean(error)" :query="query" :hide-category="Boolean(campaign?.categoryId)" @change="update" @clear="clear" @retry="refresh()" />
  </div>
</template>
