const { db } = require("../config/db");
//to create timestamp
const { FieldValue } = require("firebase-admin/firestore");
const ApiError = require("../utils/ApiError");

// Config to get .env JWT secret
const config = require("../config/config");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports = {

    // LIST USERS
    // GET: Retrieve all users
    async getAllUsers(req, res, next) {
        try {
            //call users collection
            const usersRef = db.collection("users");
            //store all users in the snapshot var
            const snapshot = await usersRef.get();

            //.empty = check if nothing in users collection, return no users exist 
            if (snapshot.empty) {
                return next(ApiError.badRequest("No users exist for this collection"));
            }

            // Structure the snapshot into an array
            // Never return the password
            const users = snapshot.docs.map((doc) => {
                const userData = doc.data();

                return {
                    id: doc.id,
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                    email: userData.email,
                    isAdmin: userData.isAdmin,
                    createdAt: userData.createdAt,
                };
            });

            return res.status(200).json(users);

        } catch (err) {
            console.error("Get users error:", err);
            return next(ApiError.internal("Users could not be retrieved", err));
        }
    },


    // REGISTER / CREATE USER
    // POST: Create a new user
    async createUser(req, res, next) {
        try {
            // Get submitted form data
            const { firstName, lastName, email, password } = req.body;

            // Get reference to users collection
            const usersRef = db.collection("users");

            // Check if email already exists
            const snapshot = await usersRef
                .where("email", "==", email)
                .get();

            if (!snapshot.empty) {
                return next(ApiError.badRequest("Email already exists"));
            }

            // Hash and salt password
            const salt = await bcrypt.genSalt(10);
            const hashPassword = await bcrypt.hash(password, salt);

            // Create new user
            const userRef = await usersRef.add({
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                email: email.trim(),
                password: hashPassword.trim(),
                isAdmin: false,
                createdAt: FieldValue.serverTimestamp(),
            });

            // Create JWT payload
            const payload = {
                id: userRef.id,
                firstName: firstName,
                lastName: lastName,
                email: email,
                isAdmin: false,
            };

            // generate JWT authentication token
            const token = jwt.sign(
                // data package saved
                payload,
                // jwt secret
                config.auth.jwtSecret,
                // TTL: jwt auth expiry time
                { expiresIn: "7d" }
            );

            // Send user and token to frontend
            return res.status(201).json({
                user: payload,
                token: token,
            });

        } catch (err) {
            console.error("User register error:", err);
            return next(ApiError.internal("Your account could not be registered", err));
        }
    },


    // LOGIN USER
    // POST: Authenticate existing user
    async loginUser(req, res, next) {
        try {
            // Get submitted email and password
            const { email, password } = req.body;

            if (!email || !password) {
                return next(ApiError.badRequest("Email and password are required"));
            }

            // Get reference to users collection
            const usersRef = db.collection("users");

            // Find user by email
            const snapshot = await usersRef
                .where("email", "==", email)
                .get();

            // Check if user exists
            if (snapshot.empty) {
                return next(ApiError.denyAccess(
                "Invalid email or password"
                ));
            }

            // Get matching user's data
            const userDoc = snapshot.docs[0];
            const user = userDoc.data();

            // Compare entered password with stored bcrypt hash
            const passwordMatch = await bcrypt.compare(
                password,
                user.password
            );

            // Check if passwords match
            if (!passwordMatch) {
                return next(ApiError.denyAccess(
                "Invalid email or password"
                ));
            }

            // Create JWT payload
            const payload = {
                id: userDoc.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                isAdmin: user.isAdmin,
            };

            // Generate JWT authentication token
            const token = jwt.sign(
                payload,
                config.auth.jwtSecret,
                { expiresIn: "7d" }
            );

            // Send user and token to frontend
            return res.status(200).json({
                user: payload,
                token: token,
            });

        } catch (err) {
            console.error("Login error:", err);
            return next(ApiError.internal("Login failed", err));
        }
    }
};
