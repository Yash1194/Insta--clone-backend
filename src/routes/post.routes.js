const express = require("express");
const postRouter = express.Router();
const PostController = require("../controllers/post.controller");
const multer = require("multer");
const identifyUser = require("../middleware/auth.middleware");

const upload = multer({storage:multer.memoryStorage()})

postRouter.post("/",upload.single("imageUrl"),identifyUser,PostController.createPostController);

postRouter.get("/",identifyUser,PostController.getPostController);

postRouter.get("/details/:postId",identifyUser,PostController.getPostControllerDetails)

module.exports = postRouter;