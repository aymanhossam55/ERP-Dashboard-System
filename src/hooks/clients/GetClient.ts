import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

interface ApiResponse {
    data: Client;
    status: string;
    error: string;
    code: number;
}

interface Client {
    id: number;
    name: string;
    email: string;
    phone: string;
    gender: string;
    country: string;
    employee: any | null;
    type: string;
    company_name: string | null;
    company_address: string | null;
    image: string;
    company_logo: string;
    company_phone: string | null;
    notes: string | null;
    have_project: boolean;
}

const getCurrentLead = async (clientID: number): Promise<Client> => {
    const res = await apiClient.get<ApiResponse>(`api/dashboard/clients/${clientID}`);
    return res.data.data;
};

const useFetchCurrentClient = (clientID: number) => {
    return useQuery({
        queryKey: ["Current_client", clientID],
        queryFn: () => getCurrentLead(clientID),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 1,
    });
};

export default useFetchCurrentClient;
