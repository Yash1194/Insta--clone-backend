const express = require("express");
const postRouter = express.Router();
const PostController = require("../controllers/post.controller");
const multer = require("multer");

const upload = multer({storage:multer.memoryStorage()})

postRouter.post("/",upload.single("imageUrl"),PostController.createPostController);

module.exports = postRouter;