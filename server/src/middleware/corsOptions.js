const config = require("../config/config")

const whitelist = config.corsAllowedOptions;
console.log(whitelist);

//helps secure node/express apps by allowing or blocking cross origin HTTP requests.
//origins: the source of a request
// Only permitted origins can access the API

const corsOptions = {
  // Check whether the request origin is allowed access
  origin: (origin, callback) => {
    if(whitelist.includes(origin) || !origin) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },

  //allowed HTTP methods 
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],

  //allow request headers
  allowedHeaders: ["Content-Type", "Authorization", "x-auth-token"],

  //successful preflight response status
  //200: allow, 403: deny access.  
  optionsSuccessStatus: 200, 
};

module.exports = corsOptions;