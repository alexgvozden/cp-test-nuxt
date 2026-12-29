// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: { baseURL: process.env.NODE_ENV === 'production' ? '/cp-test-nuxt/' : '/', head: { script: [{ src: "https://continuousproduct.com/cp.js", "data-key": "cpb_a-N6F0XKUiuJSixv", "data-feedback": "on", async: true }], title: 'Trip tips', htmlAttrs: { lang: 'en' } } },
})
