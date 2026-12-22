<script setup lang="ts">
useHead({ titleTemplate: title => title && title !== 'Tesla' ? `${title} | Tesla` : 'Tesla' })
</script>

<template>
  <div>
    <NuxtLoadingIndicator color="#2F5FD8" />
    <NuxtLayout><NuxtPage /></NuxtLayout>
  </div>
</template>
