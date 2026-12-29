// src/hooks/reports/useCreateWeeklyReport.ts
import { useMutation } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient"; // Axios instance
import { toast } from "react-toastify";

export interface WeeklyReportPayload {
    department_name: number;
    manager_name: string;
    weekly_summary: string;
    challenges: string;
    next_week_plan: string;
    special_needs: string;
}

const createWeeklyReport = async (data: WeeklyReportPayload) => {
    const response = await apiClient.post("/api/dashboard/reports/weekly", data);
    return response.data;
};

const useCreateWeeklyReport = () => {
    return useMutation({
        mutationFn: createWeeklyReport,
        onSuccess() {
            toast.success("Weekly Report Created Successfully", {
                position: "top-center",
            });
        },
    });
};

export default useCreateWeeklyReport;
