const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },
  modules: ['nuxt-auth-utils'],
  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    // Filled from NUXT_STAFF_PASSWORD.
    staffPassword: '',
    public: {
      // Vercel sets this while it builds. Link previews need a full address.
      siteUrl: vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      titleTemplate: '%s · Lintas Aksara',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+JP:wght@400;600;700&family=IBM+Plex+Sans+KR:wght@400;600;700&display=swap',
        },
      ],
    },
  },
})
