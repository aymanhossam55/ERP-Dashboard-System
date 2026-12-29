import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

type InvoiceStatus = "pending" | "confirmed";
interface invoice {
    id: number;
    name: string;
    quantity: number;
    price: number;
    vat: number;
    total: number;
    due_date: string;
    project_id: number;
    client_vat: string;
    status: InvoiceStatus;
}
interface InvoiceResponse {
    data: invoice;
    status: string;
    error: string;
    code: number;
}

const getCurrentInvoice = async (invoiceID: number): Promise<invoice> => {
    const res = await apiClient.get<InvoiceResponse>(`/api/dashboard/project/showInvoice/${invoiceID}`);

    return res.data.data;
};

const useFetchCurrentInvoice = (invoiceID: number) => {
    return useQuery({
        queryKey: ["Current_invoice", invoiceID],
        queryFn: () => getCurrentInvoice(invoiceID),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 1,
    });
};

export default useFetchCurrentInvoice;
