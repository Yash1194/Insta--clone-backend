const postRouter = require("../models/post.model");
const Post = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");
const postModel = require("../models/post.model");

const imagekit = new ImageKit({
  
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  
});

async function createPostController(req,res){
    
    const token = req.cookies.token
    if(!token){
        return res.status(401).json({
            message: "token is not provided , Unauthorized access"
        })
     
    }
    let decoded = null;

    try{
        decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded)
    }
    catch(error){
        return res.status(401).json({
            message: "token is not valid , Unauthorized access"
        })
    }

    const file = await imagekit.files.upload({
        file: await toFile(req.file.buffer, 'file'),
        fileName:   "Test",
        folder:"insta_clone"
        
    })
    const post = await Post.create({
        user : decoded.id,
        imageUrl : file.url,
        caption : req.body.caption
    })
    res.status(201).json({
        message:"post created succesfully",
        post
})
    // res.send(file);

}

async function getPostController(req, res) {

    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message: "token is not provided , Unauthorized access"
        })
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
        return res.status(401).json({
            message: "Token is not valid, Unauthorized access"
        });
    }

    const userId = decoded.id;

    const posts = await postModel.find({
        user: userId
    });

    res.status(200).json({
        message: "Posts fetched successfully",
        posts
    });

}
async function getPostControllerDetails(req, res){

    const token = req.cookies.token;
    if(!token){
        res.status(401).json({
            message:"unautherised user"
        })
    }
    let decoded
    try{
        decoded = jwt.verify(token,process.env.JWT_SECRET);
        const userId = decoded.id

        
    }catch(err){
        return res.status(401).json({
            message:"token is not valid , Unauthorized access"
        });
    }
    const userId = decoded.id;
    const postId = req.params.postId;
    const post = await postModel.findById(postId);
    if(!post){
        res.status(404).json({
            message:"post not found"
        })
    }
    const isValidUser = post.user.toString() === userId;
    if(!isValidUser){
        res.status(401).json({
            message:"unautherised user"
        })
    }
    res.status(200).json({
        message:"post fetched successfully",
        post
    })

}

module.exports = {
    createPostController,
    getPostController,
    getPostControllerDetails
}