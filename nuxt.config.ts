const appName = process.env.DEPLOY_APP;
const appConfig = `${__dirname}/apps/${appName}/nuxt.config.ts`;
export default require(appConfig);
