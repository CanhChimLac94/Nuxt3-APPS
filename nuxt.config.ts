import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  srcDir: 'src/',
  modules: [
    '@pinia/nuxt',
    // ✅ Đã xóa '@nuxtjs/tailwindcss'
  ],
  css: [
    '@vue-flow/core/dist/style.css',
    '@vue-flow/core/dist/theme-default.css',
    '~/assets/globals.css'
  ],
  build: {
    transpile: ['ant-design-vue']
  },
  vite: {
    plugins: [
      tailwindcss(), // ✅ Chỉ dùng cái này
    ],
  },
})