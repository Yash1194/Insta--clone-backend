import {RouterProvider} from "react-router"
import {router} from "./app.routes.jsx"
import "./style.scss";
import { AuthContextProvider } from "./Features/auth/authContext.jsx";
import "./Features/shared/global.scss"
import "./Features/shared/button.scss"
import { PostContextProvider } from "./Features/auth/post/context/post.context.jsx";

function App() {


  return (
   
   <AuthContextProvider>
    <PostContextProvider>
      <RouterProvider router={router}/>
    </PostContextProvider>
    </AuthContextProvider>
   
  )
}

export default App
