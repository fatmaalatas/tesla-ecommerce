<script setup lang="ts">
import type { Appointment } from '~~/types'

useHead({ title: 'Randevularım' })
const account = useAccountStore()
const toast = useToast()
const cancelling = ref<Appointment | null>(null)

async function cancel(): Promise<void> {
  const appointment = cancelling.value
  cancelling.value = null
  if (!appointment) return
  try {
    await account.removeAppointment(appointment.id)
    toast.success('Randevu iptal edildi.')
  } catch {
    toast.error('Randevu iptal edilemedi.')
  }
}
</script>

<template>
  <div class="stack">
    <div class="section-head"><h1 class="page-title">Randevularım</h1><BaseButton v-if="account.appointments.length" to="/drive">Yeni randevu</BaseButton></div>
    <BaseSpinner v-if="account.isLoading && !account.appointments.length" />
    <EmptyState v-else-if="!account.appointments.length" icon="calendar" title="Test sürüşü randevunuz yok" action-label="Test sürüşü planla" action-to="/drive" />
    <AppointmentCard v-for="a in account.appointments" :key="a.id" :appointment="a" @cancel="cancelling = a" />
    <ModalDialog :open="cancelling !== null" title="Randevuyu iptal et" @close="cancelling = null">
      <div class="stack">
        <p v-if="cancelling">{{ cancelling.vehicleName }} randevunuz silinecek. Bu işlem geri alınamaz.</p>
        <div class="actions"><BaseButton variant="danger" @click="cancel">İptal et</BaseButton><BaseButton variant="secondary" @click="cancelling = null">Vazgeç</BaseButton></div>
      </div>
    </ModalDialog>
  </div>
</template>
