const mongoose = require("mongoose");


const postSchema = new mongoose.Schema({
    
    
caption:{
    type:String,
    default:""

},
imageUrl:{
    type:String,
    required:[true , "img url is required for create the post"]
},
user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User is required for creating the post"]
}
});

module.exports = mongoose.model("Post",postSchema);