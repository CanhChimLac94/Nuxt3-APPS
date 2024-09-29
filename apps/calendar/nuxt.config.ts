// https://nuxt.com/docs/api/configuration/nuxt-config
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

const rootDir = `${__dirname}/src`;

export const nuxtConfig = {
  ssr: false,
  app: {
    head: {
      title: 'Calendar'
    },
    baseURL: `${
      process.env.NODE_ENV !== "production" ? "/" : "/sites/calendar"
    }`,
  },
  public: {
    apiBase: "/sites/calendar",
  },
  buildAssetsDir: "/js/",
  devtools: { enabled: true },
  srcDir: rootDir,
  alias: {
    "~": ``,
    "@": ``,
    assets: `~/assets`,
    images: `~/assets/images`,
    "@plugins": `~/plugins`,
  },
  components: [
    "components",
    // { path: 'components/base', prefix: 'b' },
    // { path: 'components/commons', prefix: 'b' },
    // { path: 'components/base/dropdown', prefix: 'bdd' },
    // { path: 'components/dropdown', prefix: 'dd' },
    // { path: 'components/contents', prefix: 'cont' },
  ],
  build: {
    transpile: ["vuetify"],
  },
  modules: [
    "@kevinmarrec/nuxt-pwa",
    (_options, nuxt) => {
      nuxt.hooks.hook("vite:extendConfig", (config) => {
        config.plugins.push(
          vuetify({
            autoImport: true,
            styles: { configFile: "assets/scss/settings.scss" },
          })
        );
      });
    },
    "@pinia/nuxt",
  ],
  pinia: {
    storesDirs: [`${rootDir}/stores/**`],
  },
  nitro: {
    devProxy: {
      // '/auth/': {
      //   target: 'http://localhost:8001/account/',
      //   changeOrigin: true
      // }
    },
  },
  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
  css: [`assets/scss/main.scss`],
};

export default nuxtConfig;
