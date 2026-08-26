const express = require("express");
const authController = require("../controllers/auth.controller");
const identifyUser = require("../middleware/auth.middleware")
const authRouter = express.Router();

const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

authRouter.post("/register",authController.registerController);
authRouter.post("/login",authController.loginController)

/*
@Route get/api
@access private 
@desc get looged in user
 */
authRouter.get("/get-me",identifyUser,authController.getMeController)

/*
@Route patch/api/auth/profile-pic
@access private
@desc update profile picture
 */
authRouter.patch("/profile-pic", identifyUser, upload.single("profilePic"), authController.updateProfilePicController);

module.exports = authRouter;