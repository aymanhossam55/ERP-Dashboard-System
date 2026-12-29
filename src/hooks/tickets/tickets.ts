import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { TICKET_ENDPOINT } from "../../constants/ApiEndpoints";

export interface TicketMessage {
    message: string;
    is_admin: number;
    employee: string | null;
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

export interface TicketsMeta {
    total: number;
    current_page: number;
    last_page: number;
}

export interface TicketsResponse {
    data: Ticket[];
    meta: TicketsMeta;
}

const getTickets = async (page: number): Promise<TicketsResponse> => {
    const response = await apiClient.get(`${TICKET_ENDPOINT}?page=${page}`);
    const apiData = response.data;

    return {
        data: apiData.data.data,
        meta: apiData.data.meta,
    };
};

const useFetchTickets = (page: number) => {
    return useQuery({
        queryKey: ["tickets", page],
        queryFn: () => getTickets(page),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchTickets;
