import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

const deletePosition = async (positionId: number) => {
    const res = await apiClient.get(`/api/dashboard/positions/delete/${positionId}?_method=delete`);
    return res.data;
};
const useDeletePosition = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deletePosition,
        onSuccess: () => {
            toast.success("position Deleted Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["positions"] });
        },
    });
};

export default useDeletePosition;
