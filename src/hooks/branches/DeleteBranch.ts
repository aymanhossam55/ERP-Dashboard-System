import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

const deleteBranch = async (branchId: number) => {
    const res = await apiClient.get(`/api/dashboard/branches/delete/${branchId}`, {
        params: { _method: "DELETE" },
    });
    return res.data;
};

const useDeleteBranch = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteBranch,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["branches"] });
        },
    });
};

export default useDeleteBranch;
