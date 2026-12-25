<script setup lang="ts">
const { theme } = useTheme()
useHead({ htmlAttrs: { 'data-theme': theme }, titleTemplate: title => title && title !== 'Tesla' ? `${title} | Tesla` : 'Tesla' })
</script>

<template>
  <div>
    <NuxtLoadingIndicator color="#2F5FD8" />
    <NuxtLayout><NuxtPage /></NuxtLayout>
  </div>
</template>
