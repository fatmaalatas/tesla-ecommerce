import type { UserBackend } from '~/services/userBackend'

/** .env doluysa Firebase'i, boşsa yerel demo modunu hazırlar. Firebase kodu yalnızca gerektiğinde yüklenir. */
export default defineNuxtPlugin(async () => {
  const c = useRuntimeConfig().public
  let backend: UserBackend

  if (c.firebaseApiKey && c.firebaseProjectId) {
    const { createFirebaseBackend } = await import('~/services/firebaseBackend')
    backend = createFirebaseBackend({
      apiKey: c.firebaseApiKey,
      authDomain: c.firebaseAuthDomain,
      projectId: c.firebaseProjectId,
      storageBucket: c.firebaseStorageBucket,
      messagingSenderId: c.firebaseMessagingSenderId,
      appId: c.firebaseAppId
    }, String(c.firebaseEmulator) === 'true')
  } else {
    const { createDemoBackend } = await import('~/services/demoBackend')
    backend = createDemoBackend()
  }

  return { provide: { backend } }
})
