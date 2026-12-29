import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

const deleteQuote = async (id: number) => {
    const res = await apiClient.get(`/api/dashboard/project/deleteQuote/${id}`);
    return res.data;
};

const useDeleteQuote = (projectId: number) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteQuote,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["projectDetails", projectId] });
        },
    });
};

export default useDeleteQuote;