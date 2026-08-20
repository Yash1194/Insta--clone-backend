const express = require("express");
const postRouter = express.Router();
const PostController = require("../controllers/post.controller");
const multer = require("multer");
const identifyUser = require("../middleware/auth.middleware");
const upload = multer({storage:multer.memoryStorage()})

// POST route to create a new post with image upload (/api/post)
postRouter.post("/",upload.single("imageUrl"),identifyUser,PostController.createPostController);

// GET route to fetch all posts for the logged-in user (/api/post)
postRouter.get("/",identifyUser,PostController.getPostController);

// GET route to fetch details for a specific post by ID (/api/post/details/:postId)
postRouter.get("/details/:postId",identifyUser,PostController.getPostControllerDetails)

// POST route to create a new like for a specific post (/api/post/like/:postId)
postRouter.post("/like/:postId",identifyUser,PostController.createLikeController)

// POST route to create a new unlike for a specific post (/api/post/unlike/:postId)
postRouter.post("/unlike/:postId",identifyUser,PostController.createUnlikeController)

// GET @ route to get all posts of user it allow only private access 
postRouter.get("/feed", identifyUser,PostController.getFeedController)

module.exports = postRouter;