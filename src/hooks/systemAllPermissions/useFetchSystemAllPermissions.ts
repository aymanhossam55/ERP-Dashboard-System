import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { PERMISSIONS_ENDPOINT } from "../../constants/ApiEndpoints";

export interface Permissions {
    id: number;
    name: string;
    guard_name: string;
    created_at: string;
    updated_at: string;
}

interface RawPermissionsResponse {
    data: {
        data: Permissions[];
    };
    status: string;
    error: string;
    code: number;
}
const getPermissions = async (guard?: "employee" | "admin"): Promise<RawPermissionsResponse> => {
    const config = guard ? { params: { guard } } : undefined;

    const { data } = await apiClient.get<RawPermissionsResponse>(PERMISSIONS_ENDPOINT, config);

    return data;
};

const useFetchSystemAllPermissions = (guard?: "employee" | "admin") => {
    return useQuery({
        queryKey: ["permissions", guard ?? "all"], // separate caches per guard
        queryFn: () => getPermissions(guard),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchSystemAllPermissions;
