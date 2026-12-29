import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

const deleteEmployee = async (employeeId: number) => {
    const res = await apiClient.get(`/api/dashboard/employees/delete/${employeeId}?_method=delete`);

    return res.data;
};

const useDeleteEmployee = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteEmployee,
        onSuccess: () => {
            toast.success("Employee Deleted Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["employees"] });
            queryClient.invalidateQueries({
                queryKey: ["department"],
            });
        },
    });
};

export default useDeleteEmployee;
