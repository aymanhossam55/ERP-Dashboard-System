import { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ThemeProvider } from "@/contexts/theme-context";
import { ToastContainer } from "react-toastify";
import { businessRoutes } from "@/routes/buildRouterTree";
import ProtectedRoute from "./components/shared/ProtectedRoute";
import RoleProtectedRoute from "./routes/RoleProtectedRoute";
import ERPLoader from "./components/reuse/ERPLoader";

const Login = lazy(() => import("./pages/login/Login"));
const Profile = lazy(() => import("./pages/profile/Profile"));
const NotFound404 = lazy(() => import("./pages/notFound404/NotFound404"));

const router = createBrowserRouter([
    { path: "/login", element: <Login /> },
    {
        path: "/",
        element: <ProtectedRoute />,
        children: [
            { path: "profile", element: <Profile /> },
            { path: "*", element: <NotFound404 /> },
            {
                element: <RoleProtectedRoute />,
                children: businessRoutes,
            },
        ],
    },
]);

function App() {
    return (
        <ThemeProvider storageKey="theme">
            <ToastContainer />
            <Suspense fallback={<ERPLoader />}>
                <RouterProvider router={router} />
            </Suspense>
        </ThemeProvider>
    );
}

export default App;
