const postRouter = require("../models/post.model");
const Post = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");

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


module.exports = {
    createPostController
}