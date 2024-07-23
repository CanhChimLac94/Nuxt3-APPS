// https://nuxt.com/docs/api/configuration/nuxt-config
// import { SHOP_WISE_HEAD } from './src/const/config'
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

const rootDir = `${__dirname}/src`;

const nuxtConfig = {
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
  ],
  nitro: {
    devProxy: {
      '/auth/': 'http://localhost:8001/account/'
    }
  },
  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
  // axios: {
  //   proxy: true
  // },
  // proxy: {
  //   "/account/": {
  //     target: "http://localhost:8001/account/",
  //     pathRewrite: { "^/api/": "" }
  //   },
  //   "/api/": {
  //     target: "http://localhost:8001/api/",
  //     pathRewrite: { "^/api/": "" }
  //   },
  //   "/file/": {
  //     target: "http://localhost:8001/file/",
  //     pathRewrite: { "^/file/": "" }
  //   }
  // },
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
      sessionDataType: {
        uid: 'string | number',
        account: 'string',
      }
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
