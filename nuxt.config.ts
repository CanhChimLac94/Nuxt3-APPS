// https://nuxt.com/docs/api/configuration/nuxt-config
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

const rootDir = `${__dirname}/src`;

export const nuxtConfig = {
    ssr: false,
    app: {
        // head: HEAD
        baseURL: `${process.env.NODE_ENV !== 'production' ? '/' : '/sites/video-download'}`,
    },
    public: {
        apiBase: '/sites/video-download'
    },
    buildAssetsDir: "/js/",
    devtools: { enabled: true },
    srcDir: rootDir,
    alias: {
        "~": rootDir,
        "@": rootDir,
        "assets": `${rootDir}/assets`,
        'images': `${rootDir}/assets/images`,
        '@plugins': `${rootDir}/plugins`,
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
        '@nuxtjs/i18n',
        '@nuxtjs/tailwindcss',
        '@pinia/nuxt',
    ],
    i18n: {
        locales: [
            { code: 'vi', file: 'vi.json', name: 'Tiếng Việt' },
            { code: 'en', file: 'en.json', name: 'English' }
        ],
        lazy: true,
        langDir: `${rootDir}/locales/`,
        defaultLocale: 'vi',
        strategy: 'no_prefix'
    },
    pinia: {
        storesDirs: [
            `${rootDir}/stores/**`,
        ],
    },
    nitro: {
        alias: {
            '@': rootDir,
            '~': rootDir,
        },
        devProxy: {
            // '/auth/': {
            //   target: 'http://localhost:8001/account/',
            //   changeOrigin: true
            // }
        }
    },
    vite: {
        plugins: [
            vuetify({ autoImport: true }),
        ],
        vue: {
            template: {
                transformAssetUrls,
            },
        },
    },
    css: [
        'material-icons/iconfont/material-icons.css',
        `assets/scss/app.scss`
    ],

}

export default nuxtConfig;
