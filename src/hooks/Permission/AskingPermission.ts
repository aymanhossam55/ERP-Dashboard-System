import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { PERMISSION_ENDPOINT } from "../../constants/ApiEndpoints";

interface Permission {
    id: number;
    time_from: string;
    time_to: string;
    date: string;
    reason: string;
    attachments: string | null;
    status: "approved" | "pending" | "rejected" | string;
    reject_reason: string | null;
    manager: string;
    employee: string;
    employee_id: number;
    email: string;
}

interface PermissionMeta {
    total: number;
    current_page: number;
    last_page: number;
}

interface PermissionResult {
    data: Permission[];
    meta: PermissionMeta;
}

const getPermissions = async (page: number): Promise<PermissionResult> => {
    const res = await apiClient.get(`${PERMISSION_ENDPOINT}?page=${page}`);
    const nested = res.data?.data;

    if (!Array.isArray(nested?.data)) {
        throw new Error("Invalid API response: permission data is not an array");
    }

    return {
        data: nested.data,
        meta: nested.meta || { total: 0, current_page: 1, last_page: 1 },
    };
};

const useFetchPermission = (page: number) => {
    return useQuery({
        queryKey: ["permission", page],
        queryFn: () => getPermissions(page),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchPermission;
