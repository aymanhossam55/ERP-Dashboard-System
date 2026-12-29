import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { STATISTICS_ENDPOINT } from "../../constants/ApiEndpoints";

interface StatisticsData {
    open: number;
    closed: number;
    pending: number;
}

interface StatisticsResponse {
    data: StatisticsData;
    status: string;
    error: string;
    code: number;
}

const getStatistics = async (): Promise<StatisticsData> => {
    const res = await apiClient.get<StatisticsResponse>(STATISTICS_ENDPOINT);
    
    if (!res.data || !res.data.data) {
        throw new Error("Invalid API response: missing data field");
    }

    return res.data.data;
};

const useFetchStatistics = () => {
    return useQuery({
        queryKey: ["statistics"],
        queryFn: getStatistics,
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchStatistics;