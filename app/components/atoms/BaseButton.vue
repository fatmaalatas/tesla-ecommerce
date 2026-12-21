<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'surface'
  to?: string
  type?: 'button' | 'submit' | 'reset'
}>(), {
  variant: 'primary',
  type: 'button'
})

defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="['base-button', variant]" @click="$emit('click', $event)">
    <slot />
  </NuxtLink>
  <button v-else :type="type" :class="['base-button', variant]" @click="$emit('click', $event)">
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 24px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: background-color var(--transition-smooth, 0.33s ease), color var(--transition-smooth, 0.33s ease), opacity var(--transition-smooth, 0.33s ease);
}

.base-button.primary {
  background-color: #3E6AE1;
  color: #FFFFFF;
}

.base-button.primary:hover {
  background-color: #3457B1;
}

.base-button.secondary {
  background-color: #FFFFFF;
  color: #171A20;
}

.base-button.secondary:hover {
  background-color: #EEEEEE;
}

.base-button.surface {
  background-color: #F4F4F4;
  color: #171A20;
}

.base-button.surface:hover {
  background-color: #E5E5E5;
}
</style>
