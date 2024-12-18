// https://nuxt.com/docs/api/configuration/nuxt-config
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
import hooks from './hooks.config'
// import { HEAD } from './src/const/config'

const rootDir = `${__dirname}/src`;

export const nuxtConfig = {
  hooks,
  app: {
    // head: HEAD
  },
  devtools: { enabled: true },
  target: "server",
  srcDir: rootDir,
  alias: {
    "~": ``,
    "@": ``,
    "assets": `~/assets`,
    'images': `~/assets/images`,
    '@plugins': `~/plugins`,
  },
  components: [
    'components',
    // { path: 'components/base', prefix: 'b' },
    // { path: 'components/commons', prefix: 'b' },
    // { path: 'components/base/dropdown', prefix: 'bdd' },
    // { path: 'components/dropdown', prefix: 'dd' },
    // { path: 'components/contents', prefix: 'cont' },
  ],
  build: {
    transpile: ['vuetify'],
  },
  modules: [
    '@kevinmarrec/nuxt-pwa',
    (_options, nuxt) => {
      nuxt.hooks.hook('vite:extendConfig', (config) => {
        config.plugins.push(vuetify({ autoImport: true }))
      })
    },
    '@pinia/nuxt',
    // '@sidebase/nuxt-auth',
  ],
  pinia: {
    storesDirs: [
      `${rootDir}/stores/**`,
    ],
  },
  nitro: {
    devProxy: {
      '/auth/': {
        target: 'http://localhost:8001/account/',
        changeOrigin: true
      }
    }
  },
  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
  css: [
    `assets/scss/app.scss`
  ],

}

export default nuxtConfig;
