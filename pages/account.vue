<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const account = useAccountStore()
onMounted(() => account.load())
</script>

<template>
  <div>
    <ErrorState v-if="account.error" :message="account.error" @retry="account.load(true)" />
    <NuxtPage v-else />
  </div>
</template>
