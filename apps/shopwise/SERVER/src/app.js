// const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors')
const multer = require("multer");
const { errorJson: error, successJson: success } = require("./Consts")

const indexRouter = require('./routes/index');
// const usersRouter = require('./routes/users');
const apiRouter = require('./routes/api');
const bodyParser = require('body-parser');

const upload = multer({ dest: '/tmp/' });
const app = express();

app.use(cors());
app.use(upload.any());

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, 'public')));
app.use('/file', express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
// app.use('/users', usersRouter);
app.use('/api', apiRouter);

app.use(bodyParser.urlencoded({
    extended: true
}));

// catch 404 and forward to error handler
app.use(function (req, res, next) {
    const fullUrl = req.protocol + '://' + req.get('host') + req.originalUrl;
    // res.json({
    //     url: fullUrl
    // });
    next(createError(404));
    // return error(res, `url: ${fullUrl} not found`, 404);
});

// error handler
app.use(function (err, req, res, next) {
    // return error(res, err.message, err.status || 500);
    // set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};
    // render the error page
    res.status(err.status || 500);
    res.render('error');

});

app.set('etag', false);
app.disable('etag');

module.exports = app;