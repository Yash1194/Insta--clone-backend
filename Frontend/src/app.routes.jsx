import { createBrowserRouter, Navigate } from "react-router";
import Login from "./Features/auth/pages/login";
import Register from "./Features/auth/pages/register";
import Feed from "./Features/auth/post/pages/feed";

export const router = createBrowserRouter([
   {
    path: "/",
    element: <Feed />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  }
 
]);