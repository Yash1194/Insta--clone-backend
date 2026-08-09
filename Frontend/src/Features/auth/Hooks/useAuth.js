import {useContext} from "react"
import { AuthContext } from "../authContext"
import axios from "axios";

export function useAuth(){
    const context = useContext(AuthContext);
    return context
}