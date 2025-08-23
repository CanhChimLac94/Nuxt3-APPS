import { defineNuxtConfig } from 'nuxt/config'
const appName = process.env.DEPLOY_APP;
const appConfig = `${__dirname}/apps/${appName}/nuxt.config.ts`;
console.log('appConfig', appConfig);

// export default require(appConfig);

const config = await import(appConfig)
export default defineNuxtConfig(config.default)
