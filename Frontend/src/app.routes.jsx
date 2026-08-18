import { createBrowserRouter, Navigate } from "react-router";
import Login from "./Features/auth/pages/login";
import Register from "./Features/auth/pages/register";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <h1>Welcome to 4 layer  architeture of react</h1>,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/Register",
    element: <Register />,
  }
]);