import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

const deleteDepartment = async (DepartmentId: number) => {
    const res = await apiClient.get(`/api/dashboard/departments/delete/${DepartmentId}`);
    return res.data;
};

const useDeleteDepartment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteDepartment,
        onSuccess: () => {
            toast.success("Department Deleted Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["departments"] });
        },
    });
};

export default useDeleteDepartment;
