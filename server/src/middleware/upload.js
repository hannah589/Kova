const multer = require('multer');

const upload = multer({
  // Store uploaded files in memory 
  storage: multer.memoryStorage(),
  // Set the maximum file size to 5 MB
  limits: {
    fileSize: 5 * 1024 * 1024
  },

  // Only allow files with an image MIME type: jpeg, png, webp, gif, svg
  fileFilter: (req, file, callback) => {
    const isImage = file.mimetype.startsWith('image/');

    // Accept image files and reject all other file types
    callback(null, isImage);
  }
});

module.exports = upload;
