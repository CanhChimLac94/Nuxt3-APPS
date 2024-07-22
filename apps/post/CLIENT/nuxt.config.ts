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
  auth: {
    isEnabled: true,
    disableServerSideAuth: false,
    baseURL: 'http://localhost:8001/api/auth',
    globalAppMiddleware: true,
    sessionRefresh: {
      enablePeriodically: true,
      enableOnWindowFocus: true,
    },
    provider: {
      type: 'local',
      pages: {
        login: '/account/login'
      },
      endpoints: {
        signIn: { path: '/login', method: 'post' },
        getSession: { path: '/session', method: 'get' },
        refresh: { path: '/refresh', method: 'post' },
        signOut: false,
        signUp: false,
        // signOut: { path: '/logout', method: 'post' },
        // signUp: { path: '/register', method: 'post' },
      },
      token: {
        signInResponseTokenPointer: '/token',
        type: 'Bearer',
        cookieName: 'auth.token',
        headerName: 'Authorization',
        maxAgeInSeconds: 1800,
        sameSiteAttribute: 'lax',
        cookieDomain: 'sidebase.io'
      },
      refreshToken: {
        signInResponseRefreshTokenPointer: '/refresh-token',
        refreshRequestTokenPointer: 'Bearer',
        cookieName: 'auth.token',
        maxAgeInSeconds: 1800,
        cookieDomain: 'sidebase.io'
      },
      sessionDataType: {
        id: 'string | number',
        userName: 'string',
      }
    },
  },
  css: [

  ],
  // app: {
  //   head: SHOP_WISE_HEAD
  // }
  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
}

module.exports = nuxtConfig;
export default nuxtConfig;
