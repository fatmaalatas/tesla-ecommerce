<script setup lang="ts">
import { weRobotPage as page } from '~/data/brochures/future'

useSeoMeta({ title: page.title, description: page.description, ogTitle: `${page.title} | Tesla`, ogDescription: page.description, ogImage: page.image })
</script>

<template>
  <BrochureView :page="page" />
</template>
