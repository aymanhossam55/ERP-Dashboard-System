import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

interface updateDepartmentPayload {
    id: number;
    name: {
        en: string;
        ar: string;
    };
}

const updateDepartment = async (department: updateDepartmentPayload) => {
    const res = await apiClient.post(`/api/dashboard/departments/update/${department.id}`, {
        name: department.name,
    });
    return res.data;
};

const useUpdateDepartment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateDepartment,
        onSuccess: () => {
            toast.success("Department Updated Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["departments"] });
        },
    });
};

export default useUpdateDepartment;
