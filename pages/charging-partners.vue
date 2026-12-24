<script setup lang="ts">
import { chargingPartnersPage as page } from '~/data/brochures/business'

useSeoMeta({ title: page.title, description: page.description, ogTitle: `${page.title} | Tesla`, ogDescription: page.description, ogImage: page.image })
</script>

<template>
  <BrochureView :page="page" />
</template>
