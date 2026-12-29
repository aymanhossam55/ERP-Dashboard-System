import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

interface UpdateClientPayload {
    name?: string;
    email?: string;
    phone?: string;
    gender?: string;
    country?: string;
    employeeId?: number;
    type?: string;
    company_name?: string;
    company_address?: string;
    company_logo?: File | Blob | string;
    company_phone?: string;
    notes?: string;
}

// ✅ Flexible typing for partial updates, but `id` required
const updateClient = async (client: Partial<UpdateClientPayload> & { id: number }) => {
    const form = new FormData();
    form.append("_method", "put");

    if (client.name) form.append("name", client.name);
    if (client.email) form.append("email", client.email);
    if (client.phone) form.append("phone", client.phone);
    if (client.gender) form.append("gender", client.gender);
    if (client.country) form.append("country", client.country);
    if (client.employeeId !== undefined) form.append("employeeId", client.employeeId.toString());
    form.append("type", client.type || "client");
    if (client.company_name) form.append("company_name", client.company_name);
    if (client.company_address) form.append("company_address", client.company_address);

    if (client.company_logo instanceof File) {
        form.append("company_logo", client.company_logo);
    }

    if (client.company_phone) form.append("company_phone", client.company_phone);
    if (client.notes) form.append("notes", client.notes);

    const res = await apiClient.post(`/api/dashboard/clients/${client.id}`, form, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

const useUpdateClient = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateClient,
        onSuccess: (data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["Current_client"] });
            toast.success("updated Successfully", { position: "top-center" });
        },
        onError: (error) => {
            toast.error(error.message, { position: "top-center" });
        },
    });
};

export default useUpdateClient;
