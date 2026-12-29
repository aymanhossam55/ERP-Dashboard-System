import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

interface UpdateRolePermissionsPayload {
    id: string | number;
    permissions: string[];
}

const updateEmployeePermissions = async ({ id, ...data }: UpdateRolePermissionsPayload) => {
    const response = await apiClient.post(`/api/dashboard/permissions/employees/${id}/assign-permissions`, data);
    return response.data;
};

const useUpdateEmployeePermissions = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    return useMutation({
        mutationFn: updateEmployeePermissions,

        onSuccess() {
            toast.success("Permissions Updated Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["employees"] });
            navigate("/roles_permissions");
        },
    });
};

export default useUpdateEmployeePermissions;
