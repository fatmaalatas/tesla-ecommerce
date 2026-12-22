<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <ModalDialog :open="ui.overlay === 'region'" title="Bölge ve Dil" @close="ui.close()">
    <button type="button" class="region" aria-current="true" @click="ui.close()">
      <span><strong>Türkiye</strong>Türkçe</span><NavIcon name="check" />
    </button>
    <p>Bu ödev sitesi yalnızca Türkiye bölgesi için Türkçe hazırlandı.</p>
  </ModalDialog>
</template>

<style scoped>
.region { width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; background: var(--color-surface); border: 0; border-radius: var(--radius-sm); text-align: left; font-size: 14px; }
.region strong { display: block; font-weight: 500; font-size: 17px; }
p { margin-top: 14px; font-size: 14px; color: var(--color-muted); }
</style>
