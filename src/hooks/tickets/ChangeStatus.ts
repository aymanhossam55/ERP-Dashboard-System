import { useMutation } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

interface StatusPayload {
    ticket_id: number;
    status: string; // open, working_on, closed
}

const ChangeStatusPayload = async (ticket: StatusPayload) => {
    const form = new FormData();

    form.append("ticket_id", ticket.ticket_id.toString());
    form.append("status", ticket.status);

    const res = await apiClient.post("/api/dashboard/clientTicket/changeStatus", form, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
}

const useChangeTicketStatus = () => {
    return useMutation({
        mutationFn: ChangeStatusPayload,
    });
};

export default useChangeTicketStatus;