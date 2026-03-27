export default defineNuxtConfig({
  ssr: false,
  app: {
    baseURL: '/0cms-example-nuxt/',
  },
  nitro: {
    preset: 'static'
  }
})
