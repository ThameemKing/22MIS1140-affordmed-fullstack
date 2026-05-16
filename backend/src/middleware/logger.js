const winston = require("winston");

const logger = winston.createLogger({
  level: "info",
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: "logs/requests.log" })
  ]
});

const requestLogger = (req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const durationMs = Date.now() - start;
    logger.info({
      method: req.method,
      url: req.originalUrl,
      timestamp: new Date().toISOString(),
      status: res.statusCode,
      responseTimeMs: durationMs
    });
  });
  next();
};

module.exports = { logger, requestLogger };
