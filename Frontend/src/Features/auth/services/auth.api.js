import axios from "axios";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/$/, "");

const api = axios.create({
    baseURL: `${BASE_URL}/api/auth`,
    withCredentials: true
});

async function register(username, email, password){
    try {
        const response = await api.post('/register',{username, email, password})
        return response.data
    } catch (err) {
        throw err
    }
}
async function login(username,password){
    try {
        const response = await api.post('/login',{username, password})
        return response.data
    } catch (err) {
        throw err
    }
}
async function getMe(){
    try{
        const response = await api.get("/get-me")
        return response.data
    } catch (err) {
        throw err
    }
}
async function updateProfilePic(fileOrUrl) {
    try {
        let response;
        if (typeof fileOrUrl === "string") {
            response = await api.patch("/profile-pic", { profilePic: fileOrUrl });
        } else {
            const formData = new FormData();
            formData.append("profilePic", fileOrUrl);
            response = await api.patch("/profile-pic", formData);
        }
        return response.data;
    } catch (err) {
        throw err;
    }
}

export { register, login, getMe, updateProfilePic };