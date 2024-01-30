// https://nuxt.com/docs/api/configuration/nuxt-config
// import { SHOP_WISE_HEAD } from './src/const/config'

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
    { path: 'components/commons', prefix: 'b' },
    { path: 'components/base/dropdown', prefix: 'bdd' },
    { path: 'components/dropdown', prefix: 'dd' },
    { path: 'components/contents', prefix: 'cont' },
  ],
  modules: [
    '@kevinmarrec/nuxt-pwa',
    // async (options, nuxt) => {
    //   nuxt.hooks.hook("vite:extendConfig", (config) =>
    //     // @ts-ignore
    //     config.plugins.push(vuetify())
    //   );
    // },
  ],
  css: [

  ],
  // app: {
  //   head: SHOP_WISE_HEAD
  // }

}

module.exports = nuxtConfig;
export default nuxtConfig;
