const User = require("../models/user.model");

const crypto = require("crypto");

const JWT = require("jsonwebtoken");

const bcrypt = require("bcryptjs");
const userModel = require("../models/user.model");



async function registerController(req, res) {
    try {
        const { username, email, password, bio, profilePic } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Username, email, and password are required."
            });
        }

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

        const hash = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            email,
            password: hash,
            bio,
            profilePic
        });

        const token = JWT.sign(
            {
                id: user._id,
                username: user.username
            },
            process.env.JWT_SECRET || "default_jwt_secret",
            { expiresIn: "1d" }
        );

        const isProduction = process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
        res.cookie("token", token, {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "none" : "lax"
        });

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
    } catch (error) {
        console.error("Register error:", error);
        return res.status(500).json({ message: error.message || "Server error during registration" });
    }
}


async function loginController(req, res) {
    try {
        const { email, username, password } = req.body;

        if ((!email && !username) || !password) {
            return res.status(400).json({ message: "Please provide username/email and password." });
        }

        const queryConditions = [];
        if (username) queryConditions.push({ username });
        if (email) queryConditions.push({ email });

        const user = await User.findOne({
            $or: queryConditions
        }).select("+password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        const token = JWT.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET || "default_jwt_secret",
            { expiresIn: "1d" }
        );

        const isProduction = process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
        res.cookie("token", token, {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "none" : "lax"
        });

        return res.status(200).json({
            message: "Login successful",
            user: {
                _id: user._id,
                email: user.email,
                username: user.username,
                bio: user.bio,
                profilePic: user.profilePic
            }
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: error.message || "Server error during login" });
    }
}

async function getMeController(req, res) {
    try {
        const userId = req.user.id;
        const user = await userModel.findById(userId);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({
            message: "User found",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                bio: user.bio,
                profilePic: user.profilePic
            }
        });
    } catch (error) {
        console.error("getMe error:", error);
        return res.status(500).json({ message: error.message || "Server error" });
    }
}

async function updateProfilePicController(req, res) {
    try {
        const userId = req.user.id || req.user._id;
        let profilePicUrl = req.body.profilePic;

        if (req.file) {
            const ImageKit = require("@imagekit/nodejs");
            const { toFile } = require("@imagekit/nodejs");
            const imagekit = new ImageKit({
                privateKey: process.env.IMAGEKIT_PRIVATE_KEY || "key",
            });
            const file = await imagekit.files.upload({
                file: await toFile(req.file.buffer, req.file.originalname || 'profilePic'),
                fileName: `avatar_${userId}_${Date.now()}`,
                folder: "profile_pics"
            });
            profilePicUrl = file.url;
        }

        if (!profilePicUrl) {
            return res.status(400).json({ message: "Please provide a profile picture file or image URL." });
        }

        const user = await userModel.findByIdAndUpdate(
            userId,
            { profilePic: profilePicUrl },
            { new: true }
        );

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({
            message: "Profile picture updated successfully",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                bio: user.bio,
                profilePic: user.profilePic
            }
        });
    } catch (error) {
        console.error("Update profile pic error:", error);
        return res.status(500).json({ message: error.message || "Failed to update profile picture" });
    }
}

module.exports = {
    registerController,
    loginController,
    getMeController,
    updateProfilePicController
}

