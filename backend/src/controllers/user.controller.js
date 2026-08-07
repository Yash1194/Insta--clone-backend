
const followModel = require("../models/follow.model");
const User = require("../models/user.model");


async function followUserController(req, res){
    
    const followerUsername = req.user.username;
    const followeeUsername = req.params.userId;

    
     if(followeeUsername == followerUsername){
        return res.status(200).json({
            message:"you can't follow yourself"
        })
    }

    // Check if the user to be followed exists in the database
    const isFolloweeExist = await User.findOne({
        username:followeeUsername
    })
    if(!isFolloweeExist){
        return res.status(404).json({
            message:"User you are trying follow doesn't exists "
        })
    }
    
    const isUserAlreadyExist = await followModel.findOne({
        follower:followerUsername,
        followee:followeeUsername
    })
    if(isUserAlreadyExist){
        return res.status(400).json({
            message:"You are already following this user"
        })
    }
    

    
    const followRecord = await followModel.create({
        follower:followerUsername,
        followee:followeeUsername,
        status:"pending"

        
        
    }
    
);
    
    
    res.status(201).json({
        message: `Follow request sent to ${followeeUsername}`,
        follow:followRecord
            
        
    });
}


async function unfollowController(req, res){
    
    const followerUsername = req.user.username;
    const followeeUsername = req.params.userId;
    
    
    const isUserFollowing = await followModel.findOne({
        follower:followerUsername,
        followee:followeeUsername
    })
    if(!isUserFollowing){
        return res.status(400).json({
            message:"You are not following this user"
        })
    }
    
    await followModel.findByIdAndDelete(isUserFollowing._id)
    
    res.status(200).json({
        message:`You are no longer following ${followeeUsername}`
    })
}
async function getPendingRequestsController(req, res) {

    const pendingRequests = await followModel.find({
        followee: req.user.username,
        status: "pending"
    });

    if (pendingRequests.length === 0) {
        return res.status(200).json({
            message: "No pending requests found"
        });
    }

    return res.status(200).json({
        message: "Pending requests fetched successfully",
        requests: pendingRequests
    });
}

async function acceptFollowController(req, res){
    
    const followRequest = await followModel.findOne({_id:req.params.followId,status:"pending"})
    if(!followRequest){
        return res.status(404).json({
            message:"Follow request not found"
        })
    }

    if(followRequest.followee !== req.user.username){
        return res.status(401).json({
            message:"You are not authorized to accept this follow request"
        })
    }
    followRequest.status = "accepted"
    await followRequest.save()
    
    res.status(200).json({
        message:"Follow request accepted successfully",
        follow:followRequest
    })

}

async function rejectFollowController(req, res){
    
    
    const followRequest = await followModel.findOne({_id:req.params.followId,status:"pending"})
    if(!followRequest){
        return res.status(404).json({
            message:"Follow request not found"
        })
    }

    if (followRequest.followee !== req.user.username){
        return res.status(401).json({
            message:"You are not authorized to reject this follow request"
        })
    }
    followRequest.status = "rejected"
    await followRequest.save()
    
    res.status(200).json({
        message:"Follow request rejected successfully",
        follow:followRequest
    })

}


module.exports = {
    followUserController,
    unfollowController,
    getPendingRequestsController,
    acceptFollowController,
    rejectFollowController
}


    