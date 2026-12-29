import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

const deleteTask = async (taskId: number) => {
    const res = await apiClient.post(`/api/dashboard/tasks/${taskId}`, {
        _method: "delete",
    });
    return res.data;
};

const useDeleteTask = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteTask,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
        },
    });
};

export default useDeleteTask;
