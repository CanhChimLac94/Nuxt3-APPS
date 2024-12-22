
const isLocal = eval(process.env.LOCAL);

export const hot = isLocal ? process.env.MONGODB_LOCAL_HOT : process.env.MONGODB_SERVER_HOST,
  post = isLocal ? process.env.MONGODB_LOCAL_POST : process.env.MONGODB_SERVER_POST,
  database = isLocal ? process.env.MONGODB_LOCAL_DATABASE : process.env.MONGODB_SERVER_DATABASE,
  username = isLocal ? process.env.MONGODB_LOCAL_USERNAME : process.env.MONGODB_SERVER_USERNAME,
  password = isLocal ? process.env.MONGODB_LOCAL_PASSWORD : process.env.MONGODB_SERVER_PASSWORDS;

export const config = {
  hot,
  post,
  database,
  username,
  password,
  // connectString: `mongodb://root:thiendung@${hot}:${post}/`,
  connectString: `mongodb://${hot}:${post}/${database}`,
  // connectString: `mongodb://admin:thiendung@192.168.1.22:27018/${database}`,
}

export const connectString = config.connectString;

export default config;
