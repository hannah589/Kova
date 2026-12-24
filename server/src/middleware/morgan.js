const morgan = require("morgan");

// Custom token for the number of items returned
morgan.token("items", (req, res) =>
  String(res.locals.itemCount ?? "-")
);

// Terminal logger
const terminalLogger = morgan(
  ":method :url :status :items :res[content-length] bytes - :response-time ms"
);

// File logger (local development only)
let fileLogger = (req, res, next) => next();

if (process.env.NODE_ENV !== "production") {
  const fs = require("node:fs");
  const path = require("node:path");

  fs.mkdirSync("logs", { recursive: true });

  const accessLogStream = fs.createWriteStream(
    path.join("logs", "access.log"),
    { flags: "a" }
  );

  fileLogger = morgan("combined", {
    stream: accessLogStream,
  });
}

module.exports = { terminalLogger, fileLogger };
