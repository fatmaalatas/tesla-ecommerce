<script setup lang="ts">
defineProps<{ title: string, text: string, image: string, video?: string, reverse?: boolean }>()
</script>

<template>
  <section :class="['story-inner', 'story-split', { reverse }]">
    <BaseVideo v-if="video" :src="video" :poster="image" class="photo reveal" />
    <BaseImage v-else :src="image" alt="" class="photo reveal" />
    <div class="reveal"><h2>{{ title }}</h2><p class="lead">{{ text }}</p></div>
  </section>
</template>

<style scoped>
.story-split { display: grid; grid-template-columns: minmax(0, 1fr) 290px; gap: 48px; align-items: center; }
.reverse { grid-template-columns: 290px minmax(0, 1fr); } .reverse .photo { order: 1; }
.story-split > .photo { aspect-ratio: 3 / 2; height: auto; border-radius: var(--radius); object-fit: cover; }
h2 { margin-bottom: 8px; }
@media (max-width: 900px) { .story-split, .reverse { grid-template-columns: minmax(0, 1fr); gap: 28px; } .reverse .photo { order: 0; } }
</style>
