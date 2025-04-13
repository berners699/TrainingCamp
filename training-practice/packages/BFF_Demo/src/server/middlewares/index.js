import { historyApiFallback } from 'koa2-connect-history-api-fallback'
import statica from 'koa-static'
import ErrorHandler from './ErrorHandler'
import getNodeLogger from '../utils/log'
import config from '../config'
export default function initMiddleware(app) {
    app.use(historyApiFallback({
        whiteList: config.whiteList
    }))
    const logger = getNodeLogger();
    ErrorHandler.error(app, logger);
    app.use(statica(config.staticDir))
}

