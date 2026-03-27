import type { Config } from 'tailwindcss'

export default {
  content: [
	'./src/components/**/*.{js,vue,ts}',
	'./src/layouts/**/*.vue',
	'./src/pages/**/*.vue',
	'./src/plugins/**/*.{js,ts}',
	'./nuxt.config.{js,ts}',
	'./src/app.vue',
  ],
  darkMode: 'class',
  theme: {
	extend: {
  	colors: {
    	brand: {
      	50:  '#f0f4ff',
      	100: '#dce6ff',
      	200: '#b9ccff',
      	300: '#89a8ff',
      	400: '#5477ff',
      	500: '#2f4ff5',
      	600: '#1a34e8',
      	700: '#1526c4',
      	800: '#182299',
      	900: '#1a2478',
    	},
  	},
  	fontFamily: {
    	sans: ['Inter', 'system-ui', 'sans-serif'],
  	},
	},
  },
  plugins: [],
} satisfies Config
