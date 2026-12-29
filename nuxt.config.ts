// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: { baseURL: process.env.NODE_ENV === 'production' ? '/cp-test-nuxt/' : '/', head: { title: 'Trip tips', htmlAttrs: { lang: 'en' } } },
})
