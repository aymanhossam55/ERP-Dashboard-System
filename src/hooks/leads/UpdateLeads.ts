import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

interface UpdateLeadPayload {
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
const updatelead = async (lead: Partial<UpdateLeadPayload> & { id: number }) => {
    const form = new FormData();
    form.append("_method", "put");

    if (lead.name) form.append("name", lead.name);
    if (lead.email) form.append("email", lead.email);
    if (lead.phone) form.append("phone", lead.phone);
    if (lead.gender) form.append("gender", lead.gender);
    if (lead.country) form.append("country", lead.country);
    if (lead.employeeId !== undefined) form.append("employeeId", lead.employeeId.toString());
    form.append("type", lead.type || "lead");
    if (lead.company_name) form.append("company_name", lead.company_name);
    if (lead.company_address) form.append("company_address", lead.company_address);

    if (lead.company_logo instanceof File) {
        form.append("company_logo", lead.company_logo);
    }

    if (lead.company_phone) form.append("company_phone", lead.company_phone);
    if (lead.notes) form.append("notes", lead.notes);

    const res = await apiClient.post(`/api/dashboard/clients/${lead.id}`, form, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

const useUpdateLead = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updatelead,
        onSuccess: (data) => {
            if (data.status === "error") {
                toast.error(data.error, { position: "top-center" });
            } else {
                queryClient.invalidateQueries({ queryKey: ["Current_lead"] });
                toast.success("updated Successfully", { position: "top-center" });
            }
        },
        onError: (error) => {
            toast.error(error.message, { position: "top-center" });
        },
    });
};

export default useUpdateLead;
