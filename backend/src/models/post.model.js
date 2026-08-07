// Import mongoose to define database schema and model
const mongoose = require("mongoose");

// Schema to represent user posts in MongoDB
const postSchema = new mongoose.Schema({
    
    
// Optional text caption describing the post
caption:{
    type:String,
    default:""

},
// Hosted image URL required for creating a post
imageUrl:{
    type:String,
    required:[true , "img url is required for create the post"]
},
// Reference ID pointing to the User document who created this post
user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User is required for creating the post"]
}
});

// Export the compiled "Post" model directly
module.exports = mongoose.model("Post",postSchema);