import { useMutation, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

export interface TUpdateEmployeePayload {
    name?: string;
    email?: string;
    phone?: string;
    password?: string;
    branch_id?: number | string;
    department_id?: number | string;
    position_id?: number | string;
    salary?: number | string;
    status?: "probation" | "active" | "terminated" | string;
    contract_type?: "full_time" | "part_time" | "freelance" | string;
    marital_status?: "single" | "married" | "divorced" | "widowed" | string;
    annual_leave_days?: number | string;
    normal_days?: number | string;
    sick_days?: number | string;
    contract_start_date?: string;
    contract_end_date?: string;
    shift_id?: number | string;
    attachments?: (File | Blob | string)[];
    imag?: File | Blob | string;
    date_of_birth?: string;
    nationality_id?: number | string;
}

interface UpdateEmployeeParams {
    id: string;
    data: TUpdateEmployeePayload;
}

const updateEmployee = async ({ id, data }: UpdateEmployeeParams): Promise<any> => {
    const hasFile = data.imag instanceof File || (data.attachments && data.attachments.some((file) => file instanceof File || file instanceof Blob));

    if (hasFile) {
        const formData = new FormData();

        Object.entries(data).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                if (key === "attachments" && Array.isArray(value)) {
                    value.forEach((file) => {
                        if (file instanceof File || file instanceof Blob) {
                            formData.append("attachments[]", file);
                        } else {
                            formData.append("attachments[]", file);
                        }
                    });
                } else if (value instanceof File || value instanceof Blob) {
                    formData.append(key, value);
                } else {
                    formData.append(key, String(value));
                }
            }
        });

        const response = await apiClient.post(`/api/dashboard/employees/update/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });

        return response.data;
    } else {
        const response = await apiClient.post(`/api/dashboard/employees/update/${id}`, data);
        return response.data;
    }
};

const useUpdateEmployee = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateEmployee,
        onSuccess: (_data, variables) => {
            toast.success("Employee Updated Successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["Current_employee", variables.id] });
            queryClient.invalidateQueries({ queryKey: ["employees"] });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.error, { position: "top-center" });
        },
    });
};

export default useUpdateEmployee;
