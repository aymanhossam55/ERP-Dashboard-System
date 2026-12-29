import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

const deleteEvent = async (eventId: number) => {
    const res = await apiClient.post(`/api/dashboard/events/${eventId}`, {
        _method: "delete",
    });
    return res.data;
};

const useDeleteEvent = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteEvent,
        onSuccess: () => {
            toast.success("Event Deleted Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["events"] });
        },
    });
};

export default useDeleteEvent;