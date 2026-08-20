import axios from "axios";


const api = axios.create({
    baseURL : "http://localhost:3000/api/follow",
    withCredentials : true
})

 export const getOtherUsers = async()=>{
    
        const response = await api.get("/others")
        return response.data
 }

 export const getFollowers = async(userId)=>{
    const response = await api.get(`/${userId}/followers`)
    return response.data
 }

 export const getFollowees = async(userId)=>{
    const response = await api.get(`/${userId}/followees`)
    return response.data
 }

 export const followUser = async(userId)=>{
    const response = await api.post(`/${userId}`)
    return response.data
 }
 export const unfollowUser = async(userId)=>{
    const response = await api.delete(`/${userId}`)
    return response.data
 }