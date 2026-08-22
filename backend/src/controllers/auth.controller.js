const User = require("../models/user.model");

const crypto = require("crypto");

const JWT = require("jsonwebtoken");

const bcrypt = require("bcryptjs");
const userModel = require("../models/user.model");



async function registerController(req, res) {
    

    
    const { username, email, password, bio, profilePic } = req.body;

    
    const isUserAlreadyExist = await User.findOne({
        $or: [
            { username },
            { email }
        ]
    });

    
    if (isUserAlreadyExist) {
        return res.status(400).json({
            message:
                isUserAlreadyExist.email === email
                    ? "Account already exists with this email."
                    : "Account already exists with this username."
        });
    }

    
    const hash = await bcrypt.hash(password,10);

    
    const user = await User.create({
        username,
        email,
        password: hash,
        bio,
        profilePic
    });

    
    const token = JWT.sign(
        { id: user._id,
            username:user.username
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    
    res.cookie("token", token);

    
    return res.status(201).json({
        message: "User created successfully",
        user: {
            _id: user._id,
            email: user.email,
            username: user.username,
            bio: user.bio,
            profilePic: user.profilePic
        }
    });
}


async function loginController(req, res)  {
    
    const { email,username, password } = req.body;

    
    const user = await User.findOne({
        $or: [
            { username:username },
            { email:email }
        ]
    }).select("+password")
    
    if(!user){
        return res.status(404).json({
            message: "User not found"
        });

        
    }
  
        
        const isPasswordValid = await bcrypt.compare(password, user.password);
        
        if(!isPasswordValid){
            return res.status(401).json({
                message:"Invalid password"
            })
        }
       
        const token = JWT.sign({id:user._id,username:user.username},process.env.JWT_SECRET,{expiresIn:"1d"})
       
        res.cookie("token",token,{})
       
        res.status(200).json({
            message:"Login successful",
            user:{
                _id: user._id,
                email:user.email,
                username:user.username,
                bio:user.bio,
                profilePic:user.profilePic
            }
        })
        
        
        
    
    
    
}

async function getMeController(req,res){
    const userId = req.user.id;
    user = await userModel.findById(userId);
    
    res.status(200).json({
        message: "User found",
        user:{
            _id: user._id,
            username:user.username,
            email:user.email,
            bio:user.bio,
            profilePic:user.profilePic
        }
    })
}

module.exports = {
    registerController,
    loginController,
    getMeController
}

