import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

export interface ViewRoleResponse {
    data: {
        id: number;
        name: string;
        guard_name: string;
        created_at: string;
        updated_at: string;
    };
    status: string;
    error: string;
    code: number;
}

export const getRole = async (roleId: number): Promise<ViewRoleResponse> => {
    const res = await apiClient.get(`/api/dashboard/roles/${roleId}`);
    return res.data;
};

const useShowRole = (roleId: number | null) => {
    return useQuery({
        queryKey: ["role", roleId],
        queryFn: () => getRole(roleId as number), // assert since it's guarded by `enabled`
        enabled: roleId !== null, // this prevents query when roleId is null
    });
};

export default useShowRole;
