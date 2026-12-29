import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

interface UpdateRolePermissionsPayload {
    id: number;
    NewRole: string;
}

const assignRole = async ({ id, NewRole }: UpdateRolePermissionsPayload) => {
    const isAdmin = NewRole.toLowerCase().includes("admin");
    const endpoint = isAdmin ? `/api/dashboard/roles/admins/${id}/assign-role` : `/api/dashboard/roles/employees/${id}/assign-role`;

    const response = await apiClient.post(endpoint, {
        name: NewRole,
    });

    return response.data;
};

const useAssignRole = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    return useMutation({
        mutationFn: assignRole,
        onSuccess() {
            toast.success("Role Assigned Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["roles"] });
            queryClient.invalidateQueries({ queryKey: ["employees"] });
        },
    });
};

export default useAssignRole;
