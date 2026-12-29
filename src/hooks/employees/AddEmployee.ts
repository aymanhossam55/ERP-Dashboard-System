import { useMutation } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

interface AddEmployeePayload {
    name: string;
    email: string;
    phone: string;
    password: string;
    branch_id: number;
    department_id: number;
    position_id: number;
    salary: number;
    status: string;
    contract_type: string;
    marital_status: string;
    annual_leave_days: number;
    normal_days: number;
    sick_days: number;
    contract_start_date: string;
    contract_end_date: string;
    shift_id: number;
    attachments: string[];
    imag: string;
    date_of_birth: string;
    nationality_id: number;
}

const addemployee = async (employee: AddEmployeePayload) => {
    const form = new FormData();

    form.append("name", employee.name);
    form.append("email", employee.email);
    form.append("phone", employee.phone);
    form.append("password", employee.password);
    form.append("branch_id", employee.branch_id.toString());
    form.append("department_id", employee.department_id.toString());
    form.append("position_id", employee.position_id.toString());
    form.append("salary", employee.salary.toString());
    form.append("status", employee.status);
    form.append("contract_type", employee.contract_type);
    form.append("marital_status", employee.marital_status);
    form.append("annual_leave_days", employee.annual_leave_days.toString());
    form.append("normal_days", employee.normal_days.toString());
    form.append("sick_days", employee.sick_days.toString());
    form.append("contract_start_date", employee.contract_start_date);
    form.append("contract_end_date", employee.contract_end_date);

    // Only append shift_id if it's not null
    if (employee.shift_id !== null) {
        form.append("shift_id", employee.shift_id.toString());
    }

    form.append("date_of_birth", employee.date_of_birth);
    form.append("nationality_id", employee.nationality_id.toString());
    form.append("imag", employee.imag);

    employee.attachments.forEach((file, index) => {
        form.append(`attachments[${index}]`, file);
    });

    const res = await apiClient.post("/api/dashboard/employees/create", form, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

const useAddEmployee = () => {
    return useMutation<any, AxiosError<{ error: string }>, AddEmployeePayload>({
        mutationFn: addemployee,
        onSuccess: () => {
            toast.success("Employee added successfully", { position: "top-center" });
        },
        onError: () => {
            toast.error("Failed to add employee", { position: "top-center" });
        },
    });
};

export default useAddEmployee;
