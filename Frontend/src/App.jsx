import {RouterProvider} from "react-router"
import AppRoutes from "./AppRoutes.jsx"
import "./style.scss";
import { AuthContextProvider } from "./Features/auth/authContext.jsx";
function App() {


  return (
   
   <AuthContextProvider>
    <AppRoutes/>
    </AuthContextProvider>
   
  )
}

export default App
