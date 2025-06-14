const expressWinston = require("express-winston");
const winston = require("winston");
const path = require("path");
const fs = require("fs");

const logDir = path.join(__dirname, "../logs");

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

const requestLogger = expressWinston.logger({
  transports: [
    new winston.transports.File({
      filename: path.join("logs", "request.log"),
      level: "info",
    }),
  ],
  format: winston.format.json(),
});

const errorLogger = expressWinston.errorLogger({
  transports: [
    new winston.transports.File({
      filename: path.join("logs", "error.log"),
      level: "error",
    }),
  ],
  format: winston.format.json(),
});

module.exports = { requestLogger, errorLogger };
