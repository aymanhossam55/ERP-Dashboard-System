// hooks/branches/useUpdateBranch.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

export interface BranchUpdateInput {
    phone?: string;
    email?: string;
    address?: string;
    country_id?: number;
    annual_leave_days?: number;
    normal_days?: number;
    sick_days?: number;
    long?: number;
    lat?: number;
    shift_id?: number;

    name?: { en?: string; ar?: string };
    city?: { en?: string; ar?: string };
}

interface UpdateBranchArgs {
    id: number;
    data: BranchUpdateInput;
}

// Shape of a typical validation‑error response from your API
type BranchErrorResponse = {
    message: string;
    errors?: Record<string, string[]>; // field → list of messages
};

const useUpdateBranch = () => {
    const queryClient = useQueryClient();

    return useMutation<
        { success: boolean }, // ✅ success payload
        AxiosError<BranchErrorResponse>, // ✅ typed error
        UpdateBranchArgs // ✅ variables sent to mutation
    >({
        mutationFn: async ({ id, data }) => {
            const { data: resp } = await apiClient.post(`/api/dashboard/branches/update/${id}`, data);
            return resp; // { success: true/false }
        },

        onSuccess: () => {
            toast.success("Branch updated successfully.", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["branches"] });
            queryClient.invalidateQueries({ queryKey: ["branch"] });
        },

        onError: (error) => {
            // Prefer backend message if provided
            const fallback = "Something went wrong while updating the branch.";
            const msg =
                error.response?.data?.message || (error.response?.data?.errors && Object.values(error.response.data.errors)[0]?.[0]) || fallback;

            toast.error(msg, { position: "top-center" });
            console.error("Branch update error:", error);
        },
    });
};

export default useUpdateBranch;
