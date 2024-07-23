const appName = process.env.DEPLOY_APP;
export default require(`${__dirname}/apps/${appName}/CLIENT/nuxt.config.ts`);
