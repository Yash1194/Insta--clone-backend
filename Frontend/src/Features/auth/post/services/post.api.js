import axios from "axios";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/$/, "");

const api = axios.create({
    baseURL: `${BASE_URL}/api/post`,
    withCredentials: true
});


export async function getFeedPosts(){
    const response = await api.get("/feed")
    return response.data
    
    
}
export async function createPost(imageFile,caption){
    const formData = new FormData();
    formData.append("imageUrl",imageFile)
    formData.append("caption",caption)
   
    const response = await api.post("/",formData)
    return response.data

}

export async function likePost(postId) {
    const response = await api.post("/like/" + postId);
    return response.data;
}
export async function unlikePost(postId) {
    const response = await api.post("/unlike/" + postId);
    return response.data;
}
