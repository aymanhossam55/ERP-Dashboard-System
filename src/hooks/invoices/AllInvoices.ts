import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { INVOICES_ENDPOINT } from "../../constants/ApiEndpoints";

export interface Invoice {
    id: number;
    name: string;
    quantity: number;
    price: number;
    vat: number;
    total: number;
    due_date: string;
    project_id: number;
    client_vat: string | null; // it can be a string like "ghjghjghj12"
    status: string;
    url: string;
}

export interface InvoicesMeta {
    total: number;
    current_page: number;
    last_page: number;
    per_page: number;
    from: number;
    to: number;
    next_page_url: string | null;
    prev_page_url: string | null;
}

export interface InvoicesResponse {
    data: Invoice[];
    meta: InvoicesMeta;
}

const getInvoices = async (page = 1): Promise<InvoicesResponse> => {
    const response = await apiClient.get(`${INVOICES_ENDPOINT}?page=${page}`);
    const { data } = response.data;

    return {
        data: data.data,
        meta: {
            total: data.total,
            current_page: data.current_page,
            last_page: data.last_page,
            per_page: data.per_page,
            from: data.from,
            to: data.to,
            next_page_url: data.next_page_url,
            prev_page_url: data.prev_page_url,
        },
    };
};

// hook accepts `page` argument
const useFetchInvoices = (page: number) => {
    return useQuery({
        queryKey: ["Invoices", page],
        queryFn: () => getInvoices(page),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchInvoices;
