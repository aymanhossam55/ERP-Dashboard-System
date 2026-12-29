import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

const deleteAttachment = async (attachmentId: number) => {
    const res = await apiClient.get(`/api/dashboard/employees/delete/attachment/${attachmentId}?_method=delete`);

    return res.data;
};

const useDeleteAttachment = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteAttachment,
        onSuccess: () => {
            toast.success("Attachment Deleted Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["Current_employee"] });
        },
        onError: () => toast.error("Failed to delete attachment", { position: "top-center" }),
    });
};

export default useDeleteAttachment;
