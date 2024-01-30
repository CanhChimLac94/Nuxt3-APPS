const dbLocal = true;

const config = {
  dbHost: "127.0.0.1",
  dbHostDev: "192.168.1.22",
  databaseName: "shopdb",
  dbUsername: "admin",
  dbPassword: "canhchimlac@94",
}

const { dbHost, dbHostDev, databaseName, dbUsername, dbPassword } = config;

module.exports = {
  ...config,
  // dbConnectString: "mongodb+srv://tranvandungmelinh:thiendung1994@trandung.arnrv5l.mongodb.net/mediaStream?retryWrites=true&w=majority",
  // dbConnectString: 'mongodb://frr9wp-27017.csb.app:80/mewsdb?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.0.1',

  dbConnectString: true === dbLocal
    ? `mongodb://127.0.0.1/${databaseName}`
    : `mongodb+srv://tranvandungmelinh:thiendung1994@trandung.arnrv5l.mongodb.net/${databaseName}?retryWrites=true&w=majority`,
};
