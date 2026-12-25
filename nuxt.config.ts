// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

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
      firebaseAppId: '',
      firebaseEmulator: ''
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      title: 'Tesla',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { property: 'og:site_name', content: 'Tesla' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'tr_TR' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/inter-latin-opsz-normal.woff2', crossorigin: '' }
      ],
      // Hazır HTML'de tema bilinmez; çerez ilk çizimden önce okunur ki sayfa beyaz parlamasın.
      script: [{ innerHTML: "if(/(^|; )theme=dark/.test(document.cookie))document.documentElement.dataset.theme='dark'", tagPriority: 'critical' }]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  // `nuxt generate`: sorgulu adresler (?color=, ?page=) aynı dosyaya yazılır, ayrıca üretilmez.
  nitro: { compressPublicAssets: true, prerender: { ignore: [/\?/] } },

  hooks: {
    // Firebase gibi yalnızca gerekince yüklenen paketler her sayfada önden indirilmez.
    'build:manifest': (manifest) => {
      for (const item of Object.values(manifest)) if (item.isDynamicEntry) item.prefetch = false
    }
  },

  routeRules: {
    // SSR: SEO ve güncel katalog verisi
    '/': { ssr: true },
    '/shop': { ssr: true },
    '/category/**': { ssr: true },
    '/collection/**': { ssr: true },
    '/product/**': { ssr: true },
    '/search': { ssr: true },
    '/campaigns/**': { ssr: true },
    '/models/**': { ssr: true },
    '/design/**': { ssr: true },
    '/compare': { ssr: true },
    '/inventory': { ssr: true },
    '/locations': { ssr: true },
    '/trips': { ssr: true },
    '/support/body-shop-support': { ssr: true },
    '/support/certified-installers': { ssr: true },
    // SSG: nadiren değişen içerik, derleme sırasında HTML üretilir
    '/charging': { prerender: true },
    '/home-charging': { prerender: true },
    '/supercharger': { prerender: true },
    '/supercharger-for-business': { prerender: true },
    '/destination-charging': { prerender: true },
    '/charging-partners': { prerender: true },
    '/energy_partner-with-tesla': { prerender: true },
    '/utilities': { prerender: true },
    '/commercial': { prerender: true },
    '/fleet': { prerender: true },
    '/we-robot': { prerender: true },
    '/tesla-assisted-driving/safety': { prerender: true },
    '/certified-pre-owned': { prerender: true },
    '/careers': { prerender: true },
    '/investor-relations': { prerender: true },
    '/events': { prerender: true },
    '/support': { prerender: true },
    '/support/meet-your-tesla': { prerender: true },
    '/learn': { prerender: true },
    '/updates': { prerender: true },
    '/about': { prerender: true },
    '/faq': { prerender: true },
    '/contact': { prerender: true },
    '/privacy': { prerender: true },
    '/returns': { prerender: true },
    '/terms': { prerender: true },
    '/credits': { prerender: true },
    // CSR: kullanıcıya özel ya da tarihe bağlı ekranlar
    '/cart': { ssr: false },
    '/checkout/**': { ssr: false },
    '/auth/**': { ssr: false },
    '/account/**': { ssr: false },
    '/drive': { ssr: false }
  }
})
