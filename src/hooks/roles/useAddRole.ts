import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

interface AddRolePayload {
    name: string;
    guard_name: string;
}

const addRole = async (role: AddRolePayload) => {
    const formData = new FormData();
    formData.append("name", role.name);
    formData.append("guard_name", role.guard_name);

    const res = await apiClient.post(`/api/dashboard/roles`, role);
    return res.data;
};

const useAddRole = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: addRole,
        onSuccess: () => {
            toast.success("Role added successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["roles"] });
        },
        onError: () => {
            toast.error("Failed to add role", { position: "top-center" });
        },
    });
};

export default useAddRole;
