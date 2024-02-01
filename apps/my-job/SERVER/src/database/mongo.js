

if (global.mongoDb) {
    return module.exports = global.mongoDb;
} else {
    const config = require('dotenv').config();
    const { LOCAL, DB_LOCAL_HOST, DB_SERVER_HOST, DB_MONGO_SRV, DB_NAME, DB_USER_NAME, DB_PASS } = config.parsed;

    const dbConnectString = true === LOCAL || 'true' === LOCAL
        ? `mongodb://${DB_LOCAL_HOST}/${DB_NAME}`
        : `mongodb+srv://${DB_MONGO_SRV}/${DB_NAME}?retryWrites=true&w=majority`;
    // console.log("dbConnectString: ", { dbConnectString, LOCAL });
    const mongoose = require('mongoose');
    mongoose.connect(dbConnectString, { useUrlParser: true, useUnifiedTopology: true, useNewUrlParser: true });
    mongoose.Promise = global.Promise;
    const db = mongoose.connection;
    db.on('error', err => console.log('MongoDB connection error:', err.message));

    const Schema = mongoose.Schema;
    const data = {
        mongoose: mongoose,
        Schema: Schema
    };
    global.mongoDb = data;
    module.exports = data;
}
