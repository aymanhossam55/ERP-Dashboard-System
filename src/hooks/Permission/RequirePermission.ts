import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";
import { AxiosError } from "axios";

/* ---------- Types ---------- */
export interface CreatePermissionPayload {
    date: string;
    timeFrom: string;
    timeTo: string;
    reason: string;
    attachment: File | null; // ⬅️ single file
}

export interface PermissionErrorResponse {
    message: string;
    errors?: Record<string, string[]>;
}

/* ---------- API helper ---------- */
const createPermission = async (data: CreatePermissionPayload): Promise<{ success: boolean }> => {
    const formData = new FormData();

    formData.append("date", data.date);
    formData.append("time_from", data.timeFrom);
    formData.append("time_to", data.timeTo);
    formData.append("reason", data.reason);

    if (data.attachment) {
        // ⬅️ backend expects single field 'attachment'
        formData.append("attachment", data.attachment);
    }

    const { data: response } = await apiClient.post("/api/frontend/permissionRequest/create", formData);

    return response;
};

/* ---------- Hook ---------- */
const useCreatePermission = () => {
    const queryClient = useQueryClient();

    return useMutation<
        { success: boolean }, // TData
        AxiosError<PermissionErrorResponse>, // TError
        CreatePermissionPayload // TVariables
    >({
        mutationFn: createPermission,

        onSuccess: () => {
            toast.success("Permission created successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["permission"] });
        },

        onError: (error) => {
            toast.error(error.response?.data.message ?? "Error creating permission", { position: "top-center" });
        },
    });
};

export default useCreatePermission;
