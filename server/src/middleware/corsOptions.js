const config = require("../config/config")

// filter out false values / remove missing whitelist variables
const whitelist = config.corsAllowedOptions.filter(Boolean);
console.log("Allowed origins:", whitelist);

// Secure node/express apps by allowing or blocking cross origin HTTP requests.
// Origins: the source of a request
// Only permitted origins can access the API
const corsOptions = {
  // Check whether the request origin is allowed access
  origin: (origin, callback) => {
    if(!origin || whitelist.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },

  // Allowed HTTP methods 
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],

  // Allowed request headers
  allowedHeaders: ["Content-Type", "Authorization", "x-auth-token"],

  // Successful preflight response status: 200: allow, 403: deny access 
  optionsSuccessStatus: 200, 
};

module.exports = corsOptions;