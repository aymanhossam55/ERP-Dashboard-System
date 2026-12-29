// src/hooks/reports/useCreateMonthlyReport.ts
import { useMutation } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient"; // Axios instance
import { toast } from "react-toastify";

export interface MonthlyReportPayload {
    department_name: string;
    manager_name: string;
    major_achievements: string;
    kpis: string;
    repeated_challenges: string;
    lessons_learned: string;
    next_plans: string;
}

const createMonthlyReport = async (data: MonthlyReportPayload) => {
    const response = await apiClient.post("/api/dashboard/reports/monthly", data);
    return response.data;
};

const useCreateMonthlyReport = () => {
    return useMutation({
        mutationFn: createMonthlyReport,
        onSuccess() {
            toast.success("Monthly Report Created Successfully", {
                position: "top-center",
            });
        },
    });
};

export default useCreateMonthlyReport;
