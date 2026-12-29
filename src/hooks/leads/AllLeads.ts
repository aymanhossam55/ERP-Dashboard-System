import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { LEAD_ENDPOINT } from "../../constants/ApiEndpoints";

export interface Lead {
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

export interface LeadsMeta {
    total: number;
    current_page: number;
    last_page: number;
}

export interface LeadsResponse {
    data: Lead[];
    meta: LeadsMeta;
}

const getLeads = async (page: number): Promise<LeadsResponse> => {
    const response = await apiClient.get(`${LEAD_ENDPOINT}?type=lead&page=${page}`);
    const apiData = response.data;

    return {
        data: apiData.data.data,
        meta: apiData.data.meta,
    };
};

const useFetchLeads = (page: number) => {
    return useQuery({
        queryKey: ["leads", page],
        queryFn: () => getLeads(page),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchLeads;
