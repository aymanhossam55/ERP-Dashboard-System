import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { TASKS_ENDPOINT } from "../../constants/ApiEndpoints";

export interface UpdateTaskPayload {
    name?: string;
    start_date?: string;
    deadline?: string;
    employees?: number[];
    notes?: string;
    details?: string;
    files?: File[];
    status?: 'pending' | 'in_progress' | 'completed' | 'cancelled';
}

export interface UpdateTaskResponse {
    data: any;
    status: string;
    error: string;
    code: number;
}

const updateTask = async (id: number, payload: UpdateTaskPayload): Promise<UpdateTaskResponse> => {
    const formData = new FormData();

    formData.append("_method", "put");

    Object.entries(payload).forEach(([key, value]) => {
        if (key === "files" && Array.isArray(value)) {
            value.forEach((file, index) => {
                formData.append(`files[${index}]`, file);
            });
        } else if (key === "employees" && Array.isArray(value)) {
            value.forEach((empId, index) => {
                formData.append(`employees[${index}]`, empId.toString());
            });
        } else if (value !== undefined && value !== null) {
            formData.append(key, value.toString());
        }
    });

    const res = await apiClient.post(`${TASKS_ENDPOINT}/${id}`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

const useUpdateTask = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: UpdateTaskPayload }) =>
            updateTask(id, payload),
        onSuccess: (data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["taskDetails", variables.id] });
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
        },
        onError: (error) => {
            console.error("Error updating task:", error);
        },
    });
};

export default useUpdateTask;