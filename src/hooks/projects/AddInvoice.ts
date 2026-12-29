import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

type InvoicePayload = {
    name: string;
    quantity: number;
    price: number;
    vat: number;
    total: number;
    due_date: string;
    project_id: number;
    client_vat?: string;
    status: "pending" | "confirmed";
};

const addInvoice = async (invoiceData: InvoicePayload) => {
    const res = await apiClient.post(`/api/dashboard/project/addInvoice`, invoiceData);
    return res.data;
};

const useAddInvoice = (projectId: number) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: addInvoice,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["projectDetails", projectId] });
            queryClient.invalidateQueries({ queryKey: ["invoices"] });
        },
    });
};

export default useAddInvoice;