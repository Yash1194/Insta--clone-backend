const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    profilePic: {
        type: String,
        default: "https://ik.imagekit.io/38tbxdabc/deafult%20img.webp"
    },
    bio: {
        type: String
    },
    
});

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;