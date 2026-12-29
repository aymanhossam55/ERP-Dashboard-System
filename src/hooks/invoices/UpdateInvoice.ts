import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { AxiosError } from "axios";

type InvoiceStatus = "pending" | "confirmed";

type UpdateInvoicePayload = {
    InvoiceID: number;
    name: string;
    quantity: number;
    price: number;
    vat: number;
    total: number;
    due_date: string;
    project_id: number;
    client_vat?: string;
    status: InvoiceStatus;
};

const updateInvoice = async (payload: UpdateInvoicePayload) => {
    const formData = new FormData();
    formData.append("name", payload.name);
    formData.append("quantity", String(payload.quantity));
    formData.append("price", String(payload.price));
    formData.append("vat", String(payload.vat));
    formData.append("total", String(payload.total));
    formData.append("due_date", payload.due_date);
    formData.append("project_id", String(payload.project_id));
    formData.append("client_vat", payload.client_vat ?? "");
    formData.append("status", payload.status);

    const response = await apiClient.post(`api/dashboard/project/updateInvoice/${payload.InvoiceID}`, formData);
    return response.data;
};

const useUpdateInvoices = () => {
    const queryClient = useQueryClient();

    return useMutation<void, AxiosError<{ error: string }>, UpdateInvoicePayload>({
        mutationFn: updateInvoice,
        onSuccess: () => {
            // Invalidate and refetch invoice list
            queryClient.invalidateQueries({ queryKey: ["invoices"] });
        },
        onError: (error) => {
            console.error("Failed to update invoice:", error);
        },
    });
};

export default useUpdateInvoices;
