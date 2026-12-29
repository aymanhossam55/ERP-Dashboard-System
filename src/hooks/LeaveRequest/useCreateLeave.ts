import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AxiosError } from "axios";

/** ───── Types ───── */
interface CreateLeavePayload {
    start_date: string; // YYYY‑MM‑DD
    end_date: string; // YYYY‑MM‑DD
    type: "Normal" | "Sick";
    reason: string;
    attachments: File[];
}

type LeaveErrorResponse = {
    message: string;
    errors?: Record<string, string[]>; // field → list of messages
};

/** ───── API call ───── */
const createLeave = async (data: CreateLeavePayload) => {
    const formData = new FormData();

    formData.append("start_date", data.start_date);
    formData.append("end_date", data.end_date);
    formData.append("type", data.type);
    formData.append("reason", data.reason);

    data.attachments.forEach((file) => formData.append("attachments", file));

    const res = await apiClient.post("/api/frontend/leaveRequest/create", formData);
    return res.data;
};

/** ───── Hook ───── */
const useCreateLeave = () => {
    const queryClient = useQueryClient();

    return useMutation<
        { success: boolean }, // ✅ success payload
        AxiosError<LeaveErrorResponse>, // ✅ typed error
        CreateLeavePayload // ✅ variables sent to mutation
    >({
        mutationFn: createLeave,
        onSuccess: () => {
            toast.success("Absence created successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["permissions"] });
        },
        onError: () => {
            toast.error("Error creating permission", { position: "top-center" });
        },
    });
};

export default useCreateLeave;
