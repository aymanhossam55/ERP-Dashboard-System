import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

interface UpdateRolePermissionsPayload {
    id: string | number;
    guard_name: string;
    name: string;
    permissions: string[];
}

const updateRolePermissions = async ({ id, ...data }: UpdateRolePermissionsPayload) => {
    const response = await apiClient.put(`/api/dashboard/roles/${id}`, data);
    return response.data;
};

const useUpdateRolePermissions = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    return useMutation({
        mutationFn: updateRolePermissions,
        onSuccess() {
            toast.success("Role Updated Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["roles"] });
            navigate("/roles_permissions");
        },
    });
};

export default useUpdateRolePermissions;
