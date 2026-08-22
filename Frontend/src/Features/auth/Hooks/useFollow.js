import { useState } from "react";
import{getFollowers,getFollowees,followUser,unfollowUser,getOtherUsers} from "../services/follow.api"

export const useFollow = () => {
    const [otherUsers, setOtherUsers] = useState([])
    const [followers, setFollowers] = useState([])
    const [followees, setFollowees] = useState([])

    const handleOtherUsers = async () => {
        const data = await getOtherUsers();
        setOtherUsers(data.users);
        
    }

    const handleFollowers = async(userId)=>{
        const data = await getFollowers(userId);
        setFollowers(data.followers);
    }

    const handleFollowees = async(userId)=>{
        const data = await getFollowees(userId);
        setFollowees(data.followees)
    }
 const handleFollow = async(userId)=>{
    const data = await followUser(userId)
    setOtherUsers((prev) => prev.map((user) => {
        if(user._id === userId){
            return {
    ...user,
    isFollowing: true
}
        }
        return user;
    }))
}
const handleUnfollow = async(userId)=>{
    const data = await unfollowUser(userId)
    setOtherUsers((prev) => prev.map((user) => {
        if(user._id === userId){
            return {
    ...user,
    isFollowing: false
}
        }
        return user;
    }))
}



    return {
        otherUsers,
        followers,
        followees,
        handleOtherUsers,
        handleFollowers,
        handleFollowees,
        handleFollow,
        handleUnfollow
    }
}

    