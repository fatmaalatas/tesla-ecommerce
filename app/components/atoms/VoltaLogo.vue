<template>
  <NuxtLink to="/" class="tesla-logo" aria-label="Tesla Ana Sayfa">
    <svg
      class="tesla-wordmark"
      viewBox="0 0 168 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <!-- T -->
      <path d="M0 2H24L21.6 4.3H2.4L0 2ZM10.8 5.5H13.2V16H10.8V5.5Z" fill="currentColor" />
      <!-- E -->
      <path d="M38 2H60L58.2 4.2H39.8L38 2ZM39.5 7.9H58.5V10.1H39.5V7.9ZM38 13.8H60V16H38V13.8Z" fill="currentColor" />
      <!-- S -->
      <path d="M74 2H96L94.2 4.2H76.4V7.9H96V16H74L75.8 13.8H93.6V10.1H74V2Z" fill="currentColor" />
      <!-- L -->
      <path d="M110 2H112.4V13.8H132L130.2 16H110V2Z" fill="currentColor" />
      <!-- A -->
      <path d="M146 2H168L166.2 4.2H147.8L146 2ZM146 7.9H168V16H165.6V10.1H148.4V16H146V7.9Z" fill="currentColor" />
    </svg>
  </NuxtLink>
</template>

<style scoped>
.tesla-logo {
  display: inline-flex;
  align-items: center;
  color: var(--color-ink, #171A20);
  padding: 4px 0;
}

.tesla-wordmark {
  width: 120px;
  height: auto;
  display: block;
}
</style>
