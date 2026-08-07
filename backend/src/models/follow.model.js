// Import mongoose to define database schema and model
const mongoose = require("mongoose");

// Schema to represent follow relationships between users
const followSchema = new mongoose.Schema({
    // Username of the user who is following
    follower:{
        type:String,
        
    },
    // Username of the user being followed
    followee:{
        type:String,
        
    },
    status: {
    type: String,
    enum: {
        values: ["pending", "accepted", "rejected"],
        message: "Status can be pending, accepted or rejected"
    },
    default: "pending"
}
   
    
},{
    
    timestamps:true
})


followSchema.index({follower:1,followee:1},{
    unique:true
});


const followModel = mongoose.model("Follow", followSchema);



// Export Follow model for database operations
module.exports = followModel;