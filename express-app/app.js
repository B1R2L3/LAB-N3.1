var createError   = require('http-errors');
var express       = require('express');
var path          = require('path');
var cookieParser  = require('cookie-parser');
var logger        = require('morgan');

var indexRouter     = require('./routes');
var usersRouter     = require('./routes/users');       // keep if you have routes/users.js
var customersRouter = require('./routes/customers');   // <-- you add this file

var app = express();

// ----- View engine -----
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

// ----- Middleware -----
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ----- Routes -----
app.use('/', indexRouter);
app.use('/users', usersRouter);         // remove if you don't have users
app.use('/customers', customersRouter); // /customers, /customers/new, POST /customers

// Demo: read query string -> /ping?name=YourName
app.get('/ping', (req, res) => {
    const name = req.query.name || 'world';
    res.json({ ok: true, msg: `pong, ${name}!` });
});

// ----- 404 handler -----
app.use(function (req, res, next) {
    next(createError(404));
});

// ----- Error handler -----
app.use(function (err, req, res, next) {
    // set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    // render the error page
    res.status(err.status || 500);
    res.render('error');
});

module.exports = app;
