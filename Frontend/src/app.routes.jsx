import { createBrowserRouter, Navigate } from "react-router";
import Login from "./Features/auth/pages/login";
import Register from "./Features/auth/pages/register";
import Feed from "./Features/auth/post/pages/feed";
import CreatePost from "./Features/auth/post/pages/createPost";

export const router = createBrowserRouter([
 
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
    {
    path: "/",
    element: <Feed />,
  },
  {
    path: "/create-post",
    element: <CreatePost />
  }
 
]);