import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

export interface TicketMessage {
    message: string;
    is_admin: number;
}

export interface Ticket {
    id: number;
    title: string;
    client: string;
    email: string;
    image: string;
    status: string;
    messages: TicketMessage[];
}

interface ViewTicketResponse {
    data: Ticket;
    status: string;
    error: string;
    code: number;
}

const getTicketById = async (id: number): Promise<Ticket> => {
    const response = await apiClient.get<ViewTicketResponse>(`/api/dashboard/clientTicket/show/${id}`);
    return response.data.data;
};

const useViewTicket = (id: number, enabled: boolean = true) => {
    return useQuery<Ticket>({
        queryKey: ["tickets", id],
        queryFn: () => getTicketById(id),
        enabled,
        refetchOnWindowFocus: true,
    });
};

export default useViewTicket;
