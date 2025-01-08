const appName = process.env.DEPLOY_APP;
const nuxtConfig = require(`${__dirname}/apps/${appName}/CLIENT/nuxt.config.ts`);

export default nuxtConfig;
