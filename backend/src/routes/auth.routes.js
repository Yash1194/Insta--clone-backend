
// Import express framework
const express = require("express");
// Import authentication controller functions
const authController = require("../controllers/auth.controller");

// Create a new router instance for authentication endpoints
const authRouter = express.Router();

// POST endpoint for user registration (/api/auth/register)
authRouter.post("/register",authController.registerController);

// POST endpoint for user login (/api/auth/login)
authRouter.post("/login",authController.loginController)

// Export the authRouter module
module.exports = authRouter;