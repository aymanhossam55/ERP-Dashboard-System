import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

const deleteClient = async (clientId: number) => {
    const res = await apiClient.post(`/api/dashboard/clients/${clientId}`, {
        _method: "delete",
    });
    return res.data;
};

const useDeleteClient = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteClient,
        onSuccess: () => {
            toast.success("Deleted Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["leads"] });
            queryClient.invalidateQueries({ queryKey: ["clients"] });
        },
    });
};

export default useDeleteClient;
