
const isLocal = eval(process.env.LOCAL);

export const config = {
  hot: isLocal ? process.env.MONGODB_LOCAL_HOT : process.env.MONGODB_SERVER_HOST,
  post: isLocal ? process.env.MONGODB_LOCAL_POST : process.env.MONGODB_SERVER_POST,
  database: isLocal ? process.env.MONGODB_LOCAL_DATABASE : process.env.MONGODB_SERVER_DATABASE,
  username: isLocal ? process.env.MONGODB_LOCAL_USERNAME : process.env.MONGODB_SERVER_USERNAME,
  password: isLocal ? process.env.MONGODB_LOCAL_PASSWORD : process.env.MONGODB_SERVER_PASSWORDS,
}

export default config;
