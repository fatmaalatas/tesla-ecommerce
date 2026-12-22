<script setup lang="ts">
import type { Review } from '~~/types'
import { formatDate } from '~/utils/format'

defineProps<{ review: Review, removable?: boolean }>()
defineEmits<{ remove: [] }>()
</script>

<template>
  <article class="review-item">
    <RatingStars :value="review.rating" />
    <h3>{{ review.title }}</h3>
    <p>{{ review.comment }}</p>
    <footer>{{ review.userName }} · {{ formatDate(review.createdAt) }}<span v-if="review.verifiedPurchase"> · Doğrulanmış alışveriş</span></footer>
    <button v-if="removable" type="button" class="text-link" @click="$emit('remove')">Yorumu sil</button>
  </article>
</template>

<style scoped>
.review-item { padding: 18px 0; border-bottom: 1px solid var(--color-divider); display: grid; gap: 4px; justify-items: start; }
h3 { font-size: 16px; } footer { font-size: 13px; color: var(--color-muted); }
</style>
