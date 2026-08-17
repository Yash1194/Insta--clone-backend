import {register,login,getMe} from "./services/auth.api";
import{createContext,useState,useEffect} from "react";

export const AuthContext = createContext();
export function AuthContextProvider({children}){
    const[user,setUser] = useState(null);
    const [loading,setLoading] = useState(false);
    

    
    
   
    return(
        <AuthContext.Provider value={{user,loading,setUser,setLoading}}>
            {children}
        </AuthContext.Provider>
    )
}