import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { CLIENT_ENDPOINT } from "../../constants/ApiEndpoints";

export interface Client {
    id: number;
    name: string;
    email: string;
    phone: string;
    gender: string;
    country: string;
    employee: any;
    type: string;
    image: string;
}

export interface ClientsMeta {
    total: number;
    current_page: number;
    last_page: number;
}

export interface ClientsResponse {
    data: Client[];
    meta: ClientsMeta;
}

// 🧠 Function now accepts optional search string
const getClients = async (page: number, search?: string): Promise<ClientsResponse> => {
    const params = new URLSearchParams({
        type: "client",
        page: String(page),
    });

    if (search) {
        params.append("search", search); // 👈 Only adds if `search` exists
    }

    const response = await apiClient.get(`${CLIENT_ENDPOINT}?${params.toString()}`);
    const apiData = response.data;

    return {
        data: apiData.data.data,
        meta: apiData.data.meta,
    };
};

// 🧠 Hook accepts optional search term and includes it in queryKey
const useFetchClients = (page: number, search?: string) => {
    return useQuery({
        queryKey: ["clients", page, search], // 👈 Include `search` in queryKey
        queryFn: () => getClients(page, search),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchClients;
