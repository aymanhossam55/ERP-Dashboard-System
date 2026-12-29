import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { AxiosError } from "axios";

interface AddLeadPayload {
    name: string;
    email: string;
    phone: string;
    gender: string;
    country: string;
    type: string;
    companyName: string;
    companyAddress: string;
    companyLogo?: string;
    companyPhone: string;
    notes: string;
}

const addLead = async (lead: AddLeadPayload) => {
    // Create a shallow copy of the lead object
    const payload = { ...lead };

    // Remove companyLogo if it's an empty string or undefined/null
    if (!payload.companyLogo) {
        delete payload.companyLogo;
    }

    const res = await apiClient.post("/api/dashboard/clients", payload);
    return res.data;
};

const useAddLead = () => {
    const queryClient = useQueryClient();

    return useMutation<any, AxiosError<{ message: string }>, AddLeadPayload>({
        mutationFn: addLead,
        onSuccess: () => {
            // refresh cached list
            queryClient.invalidateQueries({ queryKey: ["leads"] });
        },
    });
};

export default useAddLead;
