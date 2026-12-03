// Imports to create a file and path
const fs = require("node:fs");
const path = require("node:path");

// Logs the time taken to process req and res
const morgan = require("morgan");

// Create the logs folder if it doesn't exist
fs.mkdirSync("logs", { recursive: true });

// Create a write stream to append logs to access.log
const accessLogStream = fs.createWriteStream(
  path.join("logs", "access.log"),
  { flags: "a" }
);

// Custom token for the number of items returned
morgan.token("items", (req, res) =>
  String(res.locals.itemCount ?? "-")
);

// Terminal log format
const terminalLogger = morgan(
  ":method :url :status :items :res[content-length] bytes - :response-time ms"
);

// File logger
const fileLogger = morgan("combined", {
  stream: accessLogStream,
});

module.exports = { terminalLogger, fileLogger };
