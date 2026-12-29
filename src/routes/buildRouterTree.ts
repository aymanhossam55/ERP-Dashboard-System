import { routePermissions } from "./appRoutes";

// Convert each {path, element} into the format React‑Router expects
export const businessRoutes = routePermissions.map(({ path, element }) => ({
    path: path.startsWith("/") ? path.slice(1) : path, // make child paths relative
    element,
}));
