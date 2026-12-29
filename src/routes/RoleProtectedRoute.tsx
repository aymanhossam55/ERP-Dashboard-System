import { Navigate, Outlet, useLocation, matchPath } from "react-router-dom";
import { useAuthStore } from "../Store/authStore";
import { routePermissions } from "../routes/appRoutes";
import useEmployeeSysPermissions from "../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";

const RoleProtectedRoute = () => {
    const { user } = useAuthStore();
    const hasPermission = useEmployeeSysPermissions();
    const location = useLocation();
    const currentPath = location.pathname;

    if (user?.role === "super_admin") return <Outlet />;

    const matchedRoute = routePermissions.find((route) => matchPath({ path: route.path, end: true }, currentPath));

    if (!matchedRoute) {
        return (
            <Navigate
                to="/profile"
                replace
            />
        );
    }

    const required = matchedRoute.permissions;

    if (required.length === 1 && required[0] === "open") {
        return <Outlet />;
    }

    const allowed = required.some((perm) => hasPermission(perm));

    return allowed ? (
        <Outlet />
    ) : (
        <Navigate
            to="/profile"
            replace
        />
    );
};

export default RoleProtectedRoute;
