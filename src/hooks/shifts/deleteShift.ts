import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

const deleteShift = async (shiftId: number) => {
    const res = await apiClient.get(`/api/dashboard/shifts/delete/${shiftId}`);
    return res.data;
};

const useDeleteShift = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteShift,
        onSuccess: () => {
            toast.success("Shift Deleted Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["shifts"] });
        },
    });
};

export default useDeleteShift;
