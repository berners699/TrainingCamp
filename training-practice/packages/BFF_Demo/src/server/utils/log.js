import log4js from 'log4js'
export default function getNodeLogger() {
    const logger = log4js.getLogger();
    log4js.configure({
        appenders: {
            cheese: { type: 'file', filename: 'logs/cheese.log' }
        },
        categories: { default: { appenders: ['cheese'], level: 'info' } }
    })
    logger.level = "debug";
    return logger;
}