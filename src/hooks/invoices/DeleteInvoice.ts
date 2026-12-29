import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";
import { AxiosError } from "axios";

const deleteInvoice = async (invoiceId: number) => {
    const res = await apiClient.get(`/api/dashboard/project/deleteInvoice/${invoiceId}`);
    return res.data;
};

const useDeleteInvoice = () => {
    const queryClient = useQueryClient();

    return useMutation<any, AxiosError<{ error: string }>, number>({
        mutationFn: deleteInvoice,
        onSuccess: () => {
            toast.success("Invoice deleted successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["Invoices"] });
        },
        onError(error) {
            toast.error(error.response?.data?.error, { position: "top-center" });
        },
    });
};

export default useDeleteInvoice;
