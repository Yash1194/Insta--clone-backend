import {RouterProvider} from "react-router"
import {router} from "./app.routes.jsx"
import "./style.scss";
import { AuthContextProvider } from "./Features/auth/authContext.jsx";
import "./Features/shared/global.scss"
import "./Features/shared/button.scss"
function App() {


  return (
   
   <AuthContextProvider>
    <RouterProvider router={router}/>
    </AuthContextProvider>
   
  )
}

export default App
