const multer = require('multer');

// Configure Multer
const upload = multer({
  // Store uploaded image temporarily in memory
  storage: multer.memoryStorage(),
  // file upload size limit: 5mb
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  // filter to allow only image files 
  // MIME type: jpeg, png, webp, gif, svg
  fileFilter: (req, file, callback) => {
    const isImage = file.mimetype.startsWith("image/");

    callback(null, isImage);
  }
});

module.exports = upload;