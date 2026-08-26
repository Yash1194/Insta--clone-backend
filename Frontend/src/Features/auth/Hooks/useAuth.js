import {useContext} from "react"
import { AuthContext } from "../authContext"
import axios from "axios";
import { login, register, getMe, updateProfilePic } from "../services/auth.api"

export function useAuth(){
    const context = useContext(AuthContext);
    const { user, setUser, loading, setLoading } = context;

    const handleLogin = async (username, password) => {
        try {
            setLoading(true);
            const response = await login(username, password);
            console.log("LOGIN RESPONSE:", response);
            setUser(response.user);
            return response;
        } catch (err) {
            console.log("LOGIN ERROR:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (username, email, password) => {
        try {
            setLoading(true);
            const response = await register(username, email, password);
            console.log("REGISTER RESPONSE:", response);
            setUser(response.user);
            return response;
        } catch (err) {
            console.log("REGISTER ERROR:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateProfilePic = async (fileOrUrl) => {
        try {
            setLoading(true);
            const response = await updateProfilePic(fileOrUrl);
            if (response && response.user) {
                setUser(response.user);
            }
            return response;
        } catch (err) {
            console.log("UPDATE PROFILE PIC ERROR:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        user,
        loading,
        handleLogin,
        handleRegister,
        handleUpdateProfilePic
    };
}