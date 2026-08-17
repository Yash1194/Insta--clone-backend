import { createBrowserRouter, Navigate } from "react-router";
import Login from "./Features/auth/pages/login";
import Register from "./Features/auth/pages/register";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/Register",
    element: <Register />,
  },
]);