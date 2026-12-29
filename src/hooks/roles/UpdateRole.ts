import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

interface updateRolePayload {
    id: number;
    name: string;
    guard_name: string;
}

const updateRole = async (role: updateRolePayload) => {
    console.log(role.id);

    const res = await apiClient.put(`/api/dashboard/roles/${role.id}`, {
        name: role.name,
        guard_name: role.guard_name,
    });
    return res.data;
};

const useUpdateRole = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateRole,
        onSuccess: () => {
            toast.success("Role Updated Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["roles"] });
        },
    });
};

export default useUpdateRole;
