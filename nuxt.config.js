export default defineNuxtConfig({
  ssr: false,
  app: {
    baseURL: '/0cms-example-nuxt/',
    buildAssetsDir: 'assets',
  },
  nitro: {
    preset: 'static'
  }
})
