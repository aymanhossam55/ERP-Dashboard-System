import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

const deleteMeeting = async (meetingId: number) => {
    const res = await apiClient.get(`/api/frontend/meeting/delete/${meetingId}`);
    return res.data;
};

const useDeleteMeeting = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteMeeting,
        onSuccess: () => {
            toast.success("Meeting Deleted Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["meetings"] });
        },
    });
};

export default useDeleteMeeting;
