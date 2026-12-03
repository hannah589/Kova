const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const AuthController = require("../controllers/auth");

const validate = require("../middleware/validate");
const {
  registerSchema,
  loginSchema,
} = require("../validation/authValidation");

router.post("/register", validate(registerSchema), AuthController.createUser);

router.post("/login", validate(loginSchema), AuthController.loginUser);

router.get("/users", auth, admin, AuthController.getAllUsers);

module.exports = router;
