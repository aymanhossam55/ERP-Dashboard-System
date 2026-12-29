import { useMutation } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient"; // your axios instance or fetch wrapper
import { ASSIGN_ARCHIVE_ENDPOINT } from "../../constants/ApiEndpoints";
import { toast } from "react-toastify";

interface AssignArchivePayload {
    employee_id: number;
    archive_id: number;
}

const assignArchiveToEmployee = async (payload: AssignArchivePayload) => {
    const response = await apiClient.post(ASSIGN_ARCHIVE_ENDPOINT, payload);
    return response.data;
};

const useAssignArchiveToEmployee = () => {
    return useMutation({
        mutationFn: assignArchiveToEmployee,
        onSuccess: () => {
            toast.success("Invoice shared successfully", { position: "top-center" });
        },
        onError: () => {
            toast.error("Error sharing invoice", { position: "top-center" });
        },
    });
};

export default useAssignArchiveToEmployee;
