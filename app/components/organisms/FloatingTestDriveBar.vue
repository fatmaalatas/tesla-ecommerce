<template>
  <div v-if="route.path !== '/drive'" class="floating-test-drive-bar">
    <NuxtLink to="/drive?selectedModel=modely" class="test-drive-link">
      <NavIcon name="steering-wheel" :size="18" color="#3E6AE1" />
      <span class="label">Test Sürüşü Planlayın</span>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
</script>

<style scoped>
.floating-test-drive-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: var(--bottom-bar-height, 54px);
  background: #FFFFFF;
  border-top: 1px solid #EAEAEA;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: center;
}

.test-drive-link {
  border: 1px solid #D0D1D2;
  border-radius: 4px;
  background: #F9F9F9;
  padding: 7px 28px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.label {
  color: #171A20;
  font-size: 14px;
  font-weight: 500;
}
</style>
