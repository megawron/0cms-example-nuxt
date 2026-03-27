export default defineNuxtConfig({
  ssr: false,
  target: 'static',
  app: {
    head: {
      link: [{ rel: 'stylesheet', href: '/css/style.css' }]
    }
  }
})
