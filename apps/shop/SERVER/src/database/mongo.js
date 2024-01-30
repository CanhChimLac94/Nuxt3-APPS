

if (global.mongoDb) {
    return module.exports = global.mongoDb;
} else {
    // const mongoDB = "mongodb+srv://tranvandungmelinh:thiendung1994@trandung.arnrv5l.mongodb.net/mediaStream?retryWrites=true&w=majority";
    // const mongoDB = 'mongodb://127.0.0.1/newsdb';
    // const mongoDB = 'mongodb://frr9wp-27017.csb.app:80/mewsdb?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.0.1'
    const { dbConnectString } = require('../config/db');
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
