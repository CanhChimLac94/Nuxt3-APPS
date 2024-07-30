// https://nuxt.com/docs/api/configuration/nuxt-config
// import { SHOP_WISE_HEAD } from './src/const/config'
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
import hooks from './hooks.config'

const rootDir = `${__dirname}/src`;

export const nuxtConfig = {
  hooks,
  devtools: { enabled: true },
  target: "server",
  srcDir: rootDir,
  alias: {
    "~": "",
    "@": "",
    "assets": `${rootDir}/assets`,
    'images': `${rootDir}/assets/images`,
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
    '@sidebase/nuxt-auth',
    '@pinia/nuxt',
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
  auth: {
    isEnabled: true,
    disableServerSideAuth: false,
    baseURL: '/auth/',
    globalAppMiddleware: false,
    sessionRefresh: {
      // enablePeriodically: 50000,
      enablePeriodically: false,
      enableOnWindowFocus: true,
    },
    provider: {
      type: 'refresh',
      pages: {
        login: '/account/login'
      },
      endpoints: {
        signIn: { path: 'login', method: 'post' },
        getSession: { path: 'user', method: 'post' },
        refresh: { path: 'refresh', method: 'post' },
        signUp: { path: 'register', method: 'post' },
        signOut: { path: 'logout', method: 'post' },
      },
      token: {
        signInResponseTokenPointer: '/token',
        type: 'Bearer',
        cookieName: 'auth.token',
        headerName: 'Authorization',
        sameSiteAttribute: 'lax',
        maxAgeInSeconds: 50,
        // cookieDomain: 'sidebase.io'
      },
      refreshToken: {
        signInResponseRefreshTokenPointer: '/refreshToken',
        refreshRequestTokenPointer: 'Bearer',
        cookieName: 'auth.refreshToken',
        maxAgeInSeconds: 50,
        // cookieDomain: 'sidebase.io'
      },
      // sessionDataType: {
      //   uid: 'string',
      //   account: 'string',
      // }
    },
  },
  css: [

  ],
  // app: {
  //   head: SHOP_WISE_HEAD
  // }
}

// module.exports = nuxtConfig;
export default nuxtConfig;
