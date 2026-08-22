import {register,login,getMe} from "./services/auth.api";
import{createContext,useState,useEffect} from "react";

export const AuthContext = createContext();
export function AuthContextProvider({children}){
    const[user,setUser] = useState(null);
    const [loading,setLoading] = useState(false);
    
    useEffect(() => {
        getMe().then((data) => {
            if (data && data.user) {
                setUser(data.user);
            }
        }).catch((err) => {
            console.log("Not authenticated or getMe error:", err);
        });
    }, []);
    
    return(
        <AuthContext.Provider value={{user,loading,setUser,setLoading}}>
            {children}
        </AuthContext.Provider>
    )
}