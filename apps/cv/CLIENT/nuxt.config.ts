// https://nuxt.com/docs/api/configuration/nuxt-config

const appName = 'Profile'; // process.env.DEPLOY_APP;
const rootDir = `${__dirname}/src`;

const nuxtConfig = {
  devtools: { enabled: true },
  target: "server",
  // target: "static",
  srcDir: rootDir,
  dir: {
    public: `${rootDir}/public` // This path is relative to the srcDir
  },
  alias: {
    "~": ``,
    "@": `${rootDir}`,
    "assets": `${rootDir}/assets`,
    "~assets": `${rootDir}/assets`,
    "@assets": `${rootDir}/assets`,
    "@scss": `${rootDir}/assets/scss`,
    'images': `${rootDir}/assets/images`,
    '~images': `${rootDir}/assets/images`,
    '@images': `${rootDir}/assets/images`,
    '@plugins': `~/plugins`,

  },
  components: {
    global: true,
    dirs: [
      { path: 'components', prefix: false },
      //   // { path: 'components/base', prefix: 'b' },
      //   // { path: 'components/base/dropdown', prefix: 'bdd' },
      //   // { path: 'components/dropdown', prefix: 'dd' },
      //   // { path: 'components/contents', prefix: 'cont' },
    ]
  },
  modules: [
    '@kevinmarrec/nuxt-pwa',
    // async (options, nuxt) => {
    //   nuxt.hooks.hook("vite:extendConfig", (config) =>
    //     // @ts-ignore
    //     config.plugins.push(vuetify())
    //   );
    // },
  ],
  link: [

  ],
  css: [
    // '~/assets/css/style.css',
    '~/assets/scss/main.scss',
    // '~/assets/scss/style.scss',
  ],
  app: {
    head: {
      title: appName || "Nuxt 3",
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        // { rel: 'stylesheet', href: 'https://fonts.gstatic.com', crossorigin: "anonymous" },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Roboto&display=swap', crossorigin: "anonymous" },
        { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css', crossorigin: "anonymous" },
        // { rel: 'stylesheet', href: 'https://trandung.ddnsfree.com/cdn/css/bootstrap.min.css', crossorigin: "anonymous" },

        // CSS 
        // { rel: 'stylesheet', href: "assets/css/style.css" },

      ],
      script: [
        { src: "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js" },
      ]
    }
  }

}

module.exports = nuxtConfig;
export default nuxtConfig;
