<script setup lang="ts">
import type { DesignTrim } from '~~/types'
import { formatPrice } from '~/utils/format'

/** Bir sürüm kartı. Kartta birden çok seçenek varsa seçilince alt seçenekler açılır. */
const props = defineProps<{ model: string, trims: DesignTrim[], basePrice: number, selected: string }>()
defineEmits<{ select: [id: string], features: [] }>()
const active = computed(() => props.trims.some(t => t.id === props.selected))
const first = computed(() => props.trims[0])
const open = computed(() => active.value && props.trims.length > 1)
</script>

<template>
  <div v-if="first" :class="['trim-card', { active }]">
    <button type="button" :aria-pressed="active" @click="active || $emit('select', first.id)">
      <strong>{{ model }} <i v-if="first.badge">{{ first.badge }}</i></strong>
      <b v-if="!open">{{ formatPrice(basePrice + first.price) }}{{ trims.length > 1 ? '\'dan itibaren' : '' }}*</b>
      <small v-if="!open">{{ first.note }}</small>
    </button>
    <label v-for="trim in open ? trims : []" :key="trim.id"><input type="radio" :name="`${first.group}-drive`" :checked="trim.id === selected" @change="$emit('select', trim.id)"><span>{{ trim.choice }}</span><b>{{ formatPrice(basePrice + trim.price) }}*</b></label>
    <button v-if="active" type="button" class="more" aria-haspopup="dialog" @click="$emit('features')">Özellikleri Görüntüleyin <NavIcon name="chevron-right" :size="18" /></button>
  </div>
</template>

<style scoped>
.trim-card { border-radius: var(--radius-sm); box-shadow: inset 0 0 0 1px #8e8e8e; color: var(--color-muted); font-size: 14px; line-height: 20px; } .active { background: var(--color-card); box-shadow: inset 0 0 0 2px var(--color-ink); color: var(--color-ink); }
button { display: flex; flex-wrap: wrap; justify-content: space-between; column-gap: 12px; width: 100%; padding: 13px 16px; border: 0; background: none; color: inherit; text-align: left; } strong { display: block; color: var(--color-ink); font-weight: 500; } i { font-weight: 300; } small { flex-basis: 100%; font-size: 12px; } b { font-weight: 500; white-space: nowrap; }
.more { align-items: center; width: calc(100% - 32px); margin: 0 16px 16px; padding: 10px 12px; border-radius: var(--radius-sm); background: var(--color-surface); font-weight: 500; } .more:hover { background: var(--color-divider); }
label { display: flex; align-items: center; gap: 10px; padding: 0 16px 10px; cursor: pointer; } label b { margin-left: auto; } input { width: 16px; height: 16px; accent-color: var(--color-ink); }
</style>
