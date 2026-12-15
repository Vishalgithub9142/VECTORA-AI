import { createBrowserRouter, Navigate } from "react-router"
import Login from "./features/auth/pages/Login.jsx"
import Register from "./features/auth/pages/Register.jsx"
import Protected from "./features/auth/components/protected.jsx"
import Home from "./features/Interview/pages/Home.jsx"
import Interview from "./features/Interview/pages/Interview.jsx"
import NotFound from "./shared/pages/NotFound.jsx"

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="/home" replace />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/home",
        element: <Protected><Home /></Protected>
    },
    {
        path: "/interview/:interviewId",
        element: <Protected><Interview /></Protected>
    },
    {
        path: "*",
        element: <NotFound />
    }
])
