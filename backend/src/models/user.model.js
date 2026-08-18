// Import mongoose to define the database schema and model
const mongoose = require("mongoose");

// Define schema for User entity in MongoDB
const userSchema = new mongoose.Schema({
    // Unique username for the user account
    username: {
        type: String,
        required: true,
        unique: true
    },
    // Unique email address for the user account
    email: {
        type: String,
        required: true,
        unique: true
    },
    // Hashed password string
    password: {
        type: String,
        required: true,
        select:false
    },
    // Profile picture URL with default fallback avatar image
    profilePic: {
        type: String,
        default: "https://ik.imagekit.io/38tbxdabc/deafult%20img.webp"
    },
    // Short biography description of the user
    bio: {
        type: String
    },
    
});

// Create Mongoose model named "User" using userSchema
const userModel = mongoose.model("User", userSchema);

// Export the User model for database operations
module.exports = userModel;