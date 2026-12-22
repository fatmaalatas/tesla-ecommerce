<script setup lang="ts">
const ui = useUiStore()
const toast = useToast()
function done(): void {
  ui.close()
  toast.success('Hoş geldiniz.')
}
</script>

<template>
  <ModalDialog :open="ui.overlay === 'login'" title="Giriş yap" @close="ui.close()"><LoginForm @success="done" @navigate="ui.close()" /></ModalDialog>
</template>
