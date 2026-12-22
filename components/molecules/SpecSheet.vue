<script setup lang="ts">
import type { SpecGroup } from '~~/types'

defineProps<{ title: string, groups: SpecGroup[], image?: string, note?: string }>()
</script>

<template>
  <section class="spec-sheet">
    <div class="inner">
      <h2>{{ title }}</h2>
      <div class="body" :class="{ 'with-image': image }">
        <div>
          <section v-for="group in groups" :key="group.title">
            <h3>{{ group.title }}</h3>
            <dl><div v-for="spec in group.specs" :key="spec.name"><dt>{{ spec.name }}</dt><dd>{{ spec.value }}</dd></div></dl>
          </section>
        </div>
        <BaseImage v-if="image" :src="image" alt="" class="figure" />
      </div>
      <p v-if="note" class="note">{{ note }}</p>
    </div>
  </section>
</template>

<style scoped>
.spec-sheet { padding: 96px clamp(20px, 11.2vw, 168px); background: #000; color: #fff; }
h2 { font-size: clamp(24px, 1.95vw, 28px); font-weight: 400; line-height: 36px; margin-bottom: 40px; color: #fff; }
.body section { padding: 28px 0 36px; border-top: 1px solid #2c2d2f; }
h3 { font-size: clamp(17px, 1.4vw, 20px); line-height: 28px; font-weight: 500; margin-bottom: 16px; color: #eee; }
dl { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 32px; }
.with-image { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 48px; align-items: center; } .with-image dl { grid-template-columns: repeat(3, minmax(0, 1fr)); }
dt { color: #8e8e8e; font-size: 14px; line-height: 20px; } dd { font-size: 14px; line-height: 20px; }
.base-image.figure { height: auto; object-fit: contain; }
.note { margin-top: 24px; color: #a2a3a5; font-size: 12px; line-height: 16px; }
@media (max-width: 900px) { .with-image { grid-template-columns: minmax(0, 1fr); } .with-image .figure { order: -1; max-width: 460px; margin: 0 auto; } }
@media (max-width: 640px) { .spec-sheet { padding-block: 64px; } dl, .with-image dl { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; } }
</style>
