<script setup lang="ts">
useHead({ titleTemplate: title => title && title !== 'VOLTA' ? `${title} | VOLTA` : 'VOLTA' })
</script>

<template>
  <div>
    <NuxtLoadingIndicator color="#0E8F7E" />
    <NuxtLayout><NuxtPage /></NuxtLayout>
  </div>
</template>
