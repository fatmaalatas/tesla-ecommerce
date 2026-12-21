// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  components: [
    {
      path: '~/components',
      pathPrefix: false
    }
  ],

  modules: [
    '@pinia/nuxt'
  ],

  pinia: {
    storesDirs: ['./app/stores/**', './stores/**']
  },

  typescript: {
    strict: true
  },

  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:3001/api',
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseStorageBucket: '',
      firebaseMessagingSenderId: '',
      firebaseAppId: ''
    }
  },

  routeRules: {
    '/': { ssr: true },
    '/category/**': { ssr: true },
    '/product/**': { ssr: true },
    '/search': { ssr: true },
    '/collection/**': { ssr: true },
    '/campaigns': { ssr: true },
    '/about': { prerender: true },
    '/faq': { prerender: true },
    '/contact': { prerender: true },
    '/privacy': { prerender: true },
    '/returns': { prerender: true },
    '/terms': { prerender: true },
    '/cart': { ssr: false },
    '/checkout': { ssr: false },
    '/auth/**': { ssr: false },
    '/account/**': { ssr: false }
  }
})/