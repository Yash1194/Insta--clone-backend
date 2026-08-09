const express = require("express");
const authController = require("../controllers/auth.controller");
const identifyUser = require("../middleware/auth.middleware")
const authRouter = express.Router();

authRouter.post("/register",authController.registerController);
authRouter.post("/login",authController.loginController)

/*
@Route get/api
@access private 
@desc get looged in user
 */
authRouter.get("/get-me",identifyUser,authController.getMeController)

module.exports = authRouter;