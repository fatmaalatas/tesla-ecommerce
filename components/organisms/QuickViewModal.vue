<script setup lang="ts">
const ui = useUiStore()
const image = ref<string>()
watch(() => ui.quickViewProduct, () => { image.value = undefined })
</script>

<template>
  <ModalDialog :open="ui.quickViewProduct !== null" title="Hızlı önizleme" wide @close="ui.quickViewProduct = null">
    <div v-if="ui.quickViewProduct" class="quick">
      <ProductGallery :key="ui.quickViewProduct.id" :images="ui.quickViewProduct.images" :title="ui.quickViewProduct.title" :selected="image" />
      <div class="stack">
        <h3>{{ ui.quickViewProduct.title }}</h3>
        <PriceText :value="ui.quickViewProduct.price" :original="ui.quickViewProduct.originalPrice" large />
        <p>{{ ui.quickViewProduct.description }}</p>
        <ProductPurchase :key="ui.quickViewProduct.id" :product="ui.quickViewProduct" @color="image = $event" />
        <NuxtLink :to="`/product/${ui.quickViewProduct.slug}`" class="text-link" @click="ui.close()">Tüm ayrıntılar</NuxtLink>
      </div>
    </div>
  </ModalDialog>
</template>

<style scoped>
.quick { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; } .quick > * { min-width: 0; align-content: start; } @media (max-width: 700px) { .quick { grid-template-columns: 1fr; } }
</style>
