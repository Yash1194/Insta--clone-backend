const postRouter = require("../models/post.model");
const Post = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");
const postModel = require("../models/post.model");
const likeModel = require("../models/like.model");


const imagekit = new ImageKit({

    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,

});


async function createPostController(req, res) {


    const file = await imagekit.files.upload({
        file: await toFile(req.file.buffer, 'file'),
        fileName: "Test",
        folder: "insta_clone"

    })

    const post = await Post.create({
        user: req.user.id,
        imageUrl: file.url,
        caption: req.body.caption
    })

    res.status(201).json({
        message: "post created succesfully",
        post
    })


}

async function getPostController(req, res) {




    const userId = req.user.id;


    const posts = await postModel.find({
        user: userId
    });


    res.status(200).json({
        message: "Posts fetched successfully",
        posts
    });

}


async function getPostControllerDetails(req, res) {



    const userId = req.user.id;
    const postId = req.params.postId;

    const post = await postModel.findById(postId);

    if (!post) {
        res.status(404).json({
            message: "post not found"
        })
    }

    const isValidUser = post.user.toString() === userId;
    if (!isValidUser) {
        res.status(401).json({
            message: "unautherised user"
        })
    }

    res.status(200).json({
        message: "post fetched successfully",
        post
    })

}

async function createLikeController(req, res) {
    const username = req.user.username;
    const postId = req.params.postId;
    const post = await postModel.findById(postId);

    if (!post) {
        return res.status(404).json({
            message: "post not found"
        })
    }
    const like = await likeModel.create({
        post: postId,
        user: req.user._id
    });
    res.status(201).json({
        message: "like created successfully",
        like
    })
}
async function createUnlikeController(req, res) {
    const username = req.user.username;
    const postId = req.params.postId;

const isLiked = await likeModel.findOne({
    user: req.user._id,
    post: postId
});

if (!isLiked) {
    return res.status(400).json({
        message: "post not liked"
    });
}

await likeModel.findOneAndDelete({
    _id: isLiked._id
});
    return res.status(200).json({
        message: "post unliked successfully"
    })
}

async function getFeedController(req, res) {
    const user = req.user
    const post = await Promise.all((await postModel.find().populate('user').lean())
        .map(async (post) => {
            const isLiked = await likeModel.findOne({
                user: user._id,
                post: post._id

            })
            post.isLiked = !!isLiked;
            return post;
        }))

    res.status(200).json({
        message: "feed fetched successfully",
        post
    })
}

module.exports = {
    createPostController,
    getPostController,
    getPostControllerDetails,
    createLikeController,
    getFeedController,
    createUnlikeController
}