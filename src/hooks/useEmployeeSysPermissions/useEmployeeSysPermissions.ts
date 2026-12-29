// hooks/useEmployeeHasPermission.ts
import { useAuthStore } from "../../Store/authStore";

const useEmployeeSysPermissions = () => {
    const permissions = useAuthStore((state) => state.user?.permissions || []);

    const has = (permission: string) => permissions.includes(permission);

    return has;
};

export default useEmployeeSysPermissions;
