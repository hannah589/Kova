require('dotenv').config();
// Import Cloudinary SDK v.2 instance, which provides the SDK methods for uploading images
const cloudinary = require("cloudinary").v2;

// Configure Cloudinary: return its configuration object
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

module.exports = {
  port: process.env.PORT,

  firebase: {
    serviceAccountKey: process.env.GOOGLE_APPLICATION_CREDENTIALS
  },

  auth: {
    jwtSecret: process.env.JWT_SECRET
  },
 
  cloudinary: cloudinary,

  // Allowed CORS origins
  corsAllowedOptions: [
    // localhost
    process.env.CORS_WHITELIST_1,
    // domain
    process.env.CORS_WHITELIST_2,
    process.env.CORS_WHITELIST_3,
  ]
}