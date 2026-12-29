import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { EVENT_ENDPOINT } from "../../constants/ApiEndpoints";

interface Events {
    id: number;
    background: string;
    title: { en: string; ar: string };
    text: { en: string; ar: string };
}

interface EventResponse {
    data: Events[];
    status: string;
    error: string;
    code: number;
}

const getEvents = async () => {
    const response = await apiClient.get<EventResponse>(EVENT_ENDPOINT);
    return response.data.data;
};

const useFetchEvents = () => {
    return useQuery<Events[]>({
        queryKey: ["events"],
        queryFn: getEvents,
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchEvents;