import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

const deleteInvoice = async (id: number) => {
    const res = await apiClient.get(`/api/dashboard/project/deleteInvoice/${id}`);
    return res.data;
};

const useDeleteInvoice = (projectId: number) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteInvoice,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["projectDetails", projectId] });
        },
    });
};

export default useDeleteInvoice;