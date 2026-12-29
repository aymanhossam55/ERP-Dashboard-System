import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

interface ApiResponse {
    data: Lead;
    status: string;
    error: string;
    code: number;
}

interface Lead {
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

const getCurrentLead = async (leadID: number): Promise<Lead> => {
    const res = await apiClient.get<ApiResponse>(`api/dashboard/clients/${leadID}`);
    return res.data.data;
};

const useFetchCurrentLead = (leadID: number) => {
    return useQuery({
        queryKey: ["Current_lead", leadID],
        queryFn: () => getCurrentLead(leadID),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 1,
    });
};

export default useFetchCurrentLead;
