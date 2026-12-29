import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";
import { AxiosError } from "axios";

export interface AddArchivePayload {
    name: string;
    department: string;
    classification: string;
    attachment: File | null;
}

export interface ArchiveErrorResponse {
    message: string;
    errors?: Record<string, string[]>;
}

const createArchive = async (data: AddArchivePayload): Promise<{ success: boolean }> => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("department", data.department);
    formData.append("classification", data.classification);
    if (data.attachment) {
        formData.append("file", data.attachment);
    }

    const response = await apiClient.post("/api/dashboard/archives/create", formData);
    return response.data;
};

const useCreateArchive = () => {
    const queryClient = useQueryClient();

    return useMutation<{ success: boolean }, AxiosError<ArchiveErrorResponse>, AddArchivePayload>({
        mutationFn: createArchive,
        onSuccess: () => {
            toast.success("Archive created successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["archive"] });
        },
        onError: (error) => {
            toast.error(error.response?.data.message ?? "Error creating archive", {
                position: "top-center",
            });
        },
    });
};

export default useCreateArchive;
