import { useMutation } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

interface AddInvoicePayload {
    name: string;
    quantity: number;
    price: number;
    vat: number;
    total: number;
    due_date: string;
    project_id: number;
    status: string;
    client_vat?: string;
}

const addInvoice = async (invoice: AddInvoicePayload) => {
    const form = new FormData();

    form.append("name", invoice.name);
    form.append("quantity", invoice.quantity.toString());
    form.append("price", invoice.price.toString());
    form.append("vat", invoice.vat.toString());
    form.append("total", invoice.total.toString());
    form.append("due_date", invoice.due_date);
    form.append("project_id", invoice.project_id.toString());
    form.append("status", invoice.status);
    form.append("client_vat", invoice.client_vat || "");

    const res = await apiClient.post("/api/dashboard/project/addInvoice", form, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

const useAddInvoice = () => {
    return useMutation({
        mutationFn: addInvoice,
    });
};

export default useAddInvoice;
