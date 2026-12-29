import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

const deleteRole = async (roleID: number) => {
    const res = await apiClient.post(`/api/dashboard/roles/${roleID}?_method=delete`);
    return res.data;
};

const useDeleteRole = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteRole,
        onSuccess: () => {
            toast.success("Role deleted Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["roles"] });
        },
        onError: () => toast.error("Failed to delete attachment", { position: "top-center" }),
    });
};

export default useDeleteRole;
