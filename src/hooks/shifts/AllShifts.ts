import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { SHIFTS_ENDPOINT } from "../../constants/ApiEndpoints";

interface shifts {
    id: number;
    title: {
        en: string;
        ar: string;
    };
    date_from: string;
    date_to: string;
    time_from: string;
    time_to: string;
}

interface ShiftsResponse {
    data: shifts[];
}

const getShifts = async (): Promise<shifts[]> => {
    const res = await apiClient.get<ShiftsResponse>(SHIFTS_ENDPOINT);

    const positions = res.data?.data;

    if (!Array.isArray(positions)) {
        throw new Error("Invalid API response: shifts is not an array");
    }

    return positions;
};

const useFetchShifts = () => {
    return useQuery({
        queryKey: ["shifts"],
        queryFn: getShifts,
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchShifts;
