// src/utils/permissionByPath.ts

import { routePermissions } from "../routes/appRoutes";

export const permissionByPath = routePermissions.reduce(
    (acc, route) => {
        acc[route.path] = route.permissions;
        return acc;
    },
    {} as Record<string, string[]>,
);
