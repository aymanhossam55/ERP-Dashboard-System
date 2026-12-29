import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

interface DashboardStatisticsResponse {
    data: {
        emploiyees_count: number;

        clients_count: number;
        
        permission_requests: number;
        
        monthly_completed_projects: number;
        monthly_uncompleted_projects: number;
        projects_pending: number;
        projects_in_progress: number;
        projects_completed: number;
        projects_canceled: number;
        tasks_pending: number;
        tasks_in_progress: number;
        tasks_completed: number;
        tasks_canceled: number;
        total_tasks: number;
        total_projects: number;
    };
}

const getStatistics = async () => {
    const response = await apiClient.get<DashboardStatisticsResponse>(`/api/dashboard/home-statistics`);

    return response.data.data;
};

const useFetchDashboardStatistics = () => {
    return useQuery({
        queryKey: ["Dashboard_Statistics"],
        queryFn: getStatistics,
        refetchOnWindowFocus: false,
    });
};

export default useFetchDashboardStatistics;
