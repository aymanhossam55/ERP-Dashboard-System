import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { PERMISSION_ENDPOINT } from "../../constants/ApiEndpoints";

export interface PermissionDetails {
    id: number;
    time_from: string;
    time_to: string;
    date: string;
    reason: string;
    attachments: string;
    status: string;
    reject_reason: string;
    manager: string;
    employee: string;
    employee_id: number;
    email: string;
}

export interface PermissionDetailsResponse {
    data: PermissionDetails;
    status: string;
    error: string;
    code: number;
}

const getPermissionDetails = async (id: number): Promise<PermissionDetailsResponse> => {
    const baseEndpoint = PERMISSION_ENDPOINT.replace("/list", "");
    const res = await apiClient.get(`${baseEndpoint}/show/${id}`);
    return res.data;
};

const useFetchPermissionDetails = (id: number) => {
    return useQuery({
        queryKey: ["permissionRequest", id],
        queryFn: () => getPermissionDetails(id),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchPermissionDetails;