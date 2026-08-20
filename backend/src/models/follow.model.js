
const mongoose = require("mongoose");


const followSchema = new mongoose.Schema({
    
    follower:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
        
    },
    
    followee:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
        
    },
//     status: {
//     type: String,
//     enum: {
//         values: ["pending", "accepted", "rejected"],
//         message: "Status can be pending, accepted or rejected"
//     },
//     default: "pending"
// }
   
    
},{
    
    timestamps:true
})


followSchema.index({follower:1,followee:1},{
    unique:true
});


const followModel = mongoose.model("Follow", followSchema);



// Export Follow model for database operations
module.exports = followModel;