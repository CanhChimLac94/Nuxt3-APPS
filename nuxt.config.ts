export default defineNuxtConfig({
  devtools: { enabled: false },
  srcDir: 'src/',

  modules: [
	'@pinia/nuxt',
	'@vueuse/nuxt',
	'@nuxtjs/i18n',
  ],

  css: [
	'bootstrap/dist/css/bootstrap.min.css',
	'~/assets/css/tailwind.css',
	'~/assets/css/main.css',
  ],

  postcss: {
	plugins: {
  	  tailwindcss: {},
  	  autoprefixer: {},
	},
  },

  i18n: {
	defaultLocale: 'en',
	restructureDir: false,
	langDir: 'locales',
	locales: [
  	  { code: 'en', language: 'en-US', file: 'en.base.json', name: 'English' },
  	  { code: 'vi', language: 'vi-VN', file: 'vi.base.json', name: 'Tiếng Việt' },
	],
	strategy: 'no_prefix',
	detectBrowserLanguage: {
  	  useCookie: true,
  	  cookieKey: 'i18n_redirected',
  	  redirectOn: 'root',
	},
  },

  app: {
	head: {
  	title: 'MBTI Test – Discover Your Personality Type',
  	htmlAttrs: { lang: 'en' },
  	meta: [
    	{ charset: 'utf-8' },
    	{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
    	{
      	name: 'description',
      	content: 'Take the free MBTI personality test and discover your type. Get detailed analysis, strengths, weaknesses, and career advice.',
    	},
    	{ property: 'og:title', content: 'MBTI Test – Discover Your Personality Type' },
    	{ property: 'og:description', content: 'Free MBTI personality test with detailed results and advice.' },
    	{ property: 'og:type', content: 'website' },
  	],
  	link: [
    	{
      	rel: 'stylesheet',
      	href: 'https://fonts.googleapis.com/icon?family=Material+Icons|Material+Icons+Outlined',
    	},
    	{
      	rel: 'preconnect',
      	href: 'https://fonts.googleapis.com',
    	},
  	],
	},
  },

  nitro: {
	routeRules: {
  	'/api/**': { headers: { 'Cache-Control': 'no-store' } },
	},
  },

  runtimeConfig: {
	rateLimitMax: 10,
	rateLimitWindowMs: 60000,
  },

  compatibilityDate: '2024-04-03',
})
