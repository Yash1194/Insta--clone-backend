const Follow = require("../models/follow.model")
const User = require("../models/user.model")


async function followUserController(req,res){
    try{
        const followerId = req.user.id;
        const followeeId = req.params.userId;

        // you can't follow yourself

        if(followerId === followeeId){
          return res.status(404).json({message:"You can't follow yourself"})  
        }
        // check whether target user exits or not
        const user = await User.findById(followeeId);
        if(!user){
            return res.status(404).json({
                message:"user not found"
            })
        }
        // check existing follow 

        const alreadyFollowing = await Follow.findOne({
            follower: followerId,
            followee: followeeId
        })
        if(alreadyFollowing){
            return res.status(400).json({
                message:"you already follow this user"
            })
        }
        // create follow relation
        const follow = await Follow.create({
            follower: followerId,
            followee: followeeId
        })
        await follow.save();
        res.status(201).json({
            message:"User followed successfully",
            follow
        })

    }
    catch(error){
        console.error("FOLLOW ERROR",error)
        return res.status(500).json({message:"internal server error"})
    }
}


async function unfollowUserController(req, res) {
    try {
        const followerId = req.user.id;
        const followeeId = req.params.userId;

        const follow = await Follow.findOne({
            follower: followerId,
            followee: followeeId
        });

        if (!follow) {
            return res.status(400).json({
                message: "You are not following this user"
            });
        }

        await Follow.findByIdAndDelete(follow._id);

        return res.status(200).json({
            message: "User unfollowed successfully"
        });

    } catch (error) {
        console.error("UNFOLLOW ERROR:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

async function getFollowerController (req,res){
    try {
        const userId = req.params.userId;

        const followers = await Follow.find({
            followee: userId
        }).populate("follower", "username profilePicture profilePic");

        return res.status(200).json({
            message: "Followers fetched successfully",
            followers
        })
    } catch (error) {
        console.error("GET FOLLOWER ERROR", error);
        return res.status(500).json({
            message: "Internal server error"
        })
    }
}
async function getFolloweeController(req, res) {
    try {
        const userId = req.params.userId;

        const followee = await Follow.find({
            follower: userId
        }).populate("followee", "username profilePicture profilePic");

        return res.status(200).json({
            message: "Followees fetched successfully",
            followees: followee
        });

    } catch (error) {
        console.error("GET FOLLOWING ERROR:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

async function getOtherUsersController(req, res) {
    try {
        const currentUserId = req.user.id;

        const allUsers = await User.find();

        const followees = await Follow.find({
            follower: currentUserId
        });
        const followeeIds = followees.map((follow) => follow.followee);

        const otherUsers = allUsers
            .filter((user) => {
                return user._id && currentUserId && user._id.toString() !== currentUserId.toString();
            })
            .map((user) => {
                const isFollowing = followeeIds.some(
                    (followeeId) => followeeId && user._id && followeeId.toString() === user._id.toString()
                );

                return {
                    ...user.toObject(),
                    isFollowing
                };
            });

        return res.status(200).json({
            message: "other user fetched successfully",
            users: otherUsers  
        });

    } catch (error) {
        console.error("OTHER USER ERROR", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}
 
    
module.exports = {
    followUserController,
    unfollowUserController,
    getFollowerController,
    getFolloweeController,
    getOtherUsersController
}