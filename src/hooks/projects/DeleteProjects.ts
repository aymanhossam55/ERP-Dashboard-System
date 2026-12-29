import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

const deleteProjects = async (ProjectsId: number) => {
    const res = await apiClient.post(`/api/dashboard/projects/${ProjectsId}`, {
        _method: "delete",
    });
    return res.data;
};

const useDeleteProjects = () => {
    const queryClient = useQueryClient();

    return useMutation<any, AxiosError<{ error: string }>, number>({
        mutationFn: deleteProjects,
        onSuccess: (error) => {
            toast.error(error.response?.data?.message, { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["projects"] });
        },
    });
};

export default useDeleteProjects;
