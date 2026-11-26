const morgan = require('morgan');
const express = require('express');
const passport = require('passport');
const app = express();

const cors = require('./middlewares/cors');
const mongooseDriver = require('./middlewares/mongodb/mongooseDriver');
const logErrorApi = require('./middlewares/logErrorApi');
const passportStrategy = require('./middlewares/auth/passportStrategy');


/***** MIDDLEWARES *****/
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cors);
app.use(passport.initialize());
passportStrategy(passport);

mongooseDriver.connectDefault(global.myapp_api.env.mongodb);


/***** GLOBAL *****/
app.use((req, res, next) => { global.myapp_api.req = req; global.myapp_api.res = res; next(); });


/***** API ROUTES *****/
app.use('/', require('./routes/index.js'));


/***** ERROR HANDLERS *****/
const onBadURL = logErrorApi.onBadURL.bind(logErrorApi);
const onEndpointError = logErrorApi.onEndpointError.bind(logErrorApi);
const onUncaught = logErrorApi.onUncaught.bind(logErrorApi);
const onUnhandled = logErrorApi.onUnhandled.bind(logErrorApi);
app.use(onBadURL);
app.use(onEndpointError);
onUncaught();
onUnhandled();


module.exports = app;
