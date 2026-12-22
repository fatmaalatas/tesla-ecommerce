<script setup lang="ts">
useHead({ titleTemplate: title => title && title !== 'VOLTA' ? `${title} | VOLTA` : 'VOLTA' })
</script>

<template>
  <div>
    <NuxtLoadingIndicator color="#2F5FD8" />
    <NuxtLayout><NuxtPage /></NuxtLayout>
  </div>
</template>
