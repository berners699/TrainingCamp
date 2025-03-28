const { historyApiFallback } = require('koa2-connect-history-api-fallback');
const static = require('koa-static');
const ErrorHandler = require('./ErrorHandler');
const getNodeLogger = require('../utils/log');
const config = require('../config');
module.exports = function initMiddleware(app) {
    app.use(historyApiFallback({
        whiteList: config.whiteList
    }))
    const logger = getNodeLogger();
    ErrorHandler.error(app, logger);
    app.use(static(config.staticDir))
}

