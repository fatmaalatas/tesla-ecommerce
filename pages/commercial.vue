<script setup lang="ts">
import { commercialPage as page } from '~/data/brochures/energy'

useSeoMeta({ title: page.title, description: page.description, ogTitle: `${page.title} | Tesla`, ogDescription: page.description, ogImage: page.image })
</script>

<template>
  <BrochureView :page="page" />
</template>
