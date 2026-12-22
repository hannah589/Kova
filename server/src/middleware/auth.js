const jwt = require("jsonwebtoken");
const config = require("../config/config");
const ApiError = require("../utils/ApiError");

// Middleware function to authenticate users using JWT.
function login(req, res, next) {

// Get token from Authorization header
  const authHeader = req.headers.authorization;

	// Check if token exists and uses Bearer authentication
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(ApiError.denyAccess("Access denied. Please log in."));
  }

	// Remove Bearer prefix to get the token
  const token = authHeader.split(" ")[1];
	
	try {
		// Decode, verify and check token expiry. Must use the same JWT set-up in the login controller
		const decoded = jwt.verify(
			token, 
			config.auth.jwtSecret
		);
	
		// Attach decoded user data to the request
		req.user = decoded;

		next();
	} catch (error) {
		return next(ApiError.denyAccess(
			"Your session is invalid or has expired. Please log in again."
		));
	}
}

module.exports = login;
