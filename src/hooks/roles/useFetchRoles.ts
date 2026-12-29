import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

interface Role {
    id: number;
    name: string;
    guard_name: string;
    permissions: string[];
}

interface RoleResponse {
    data: Role[];
}

const getRoles = async (guard?: "employee" | "admin"): Promise<Role[]> => {
    const url = guard ? `/api/dashboard/roles?guard=${guard}` : "/api/dashboard/roles";
    const res = await apiClient.get<RoleResponse>(url);

    const roles = res.data?.data;

    console.log(roles);

    if (!Array.isArray(roles)) {
        throw new Error("Invalid API response: roles is not an array");
    }

    return roles;
};

const useFetchRoles = (guard?: "employee" | "admin") => {
    return useQuery({
        queryKey: ["roles", guard],
        queryFn: () => getRoles(guard),
        refetchOnWindowFocus: false,
        retry: 3,
        enabled: true,
    });
};

export default useFetchRoles;
