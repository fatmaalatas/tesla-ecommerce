<template>
  <div class="default-layout">
    <TheHeader />
    <main class="page-main">
      <slot />
    </main>
    <TheFooter />
    <FloatingTestDriveBar />
  </div>
</template>

<style scoped>
.default-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-white, #FFFFFF);
}

.page-main {
  flex: 1;
  padding-top: var(--nav-height, 56px);
}
</style>
