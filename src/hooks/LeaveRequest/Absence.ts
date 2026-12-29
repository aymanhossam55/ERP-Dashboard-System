import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { ABSENCE_ENDPOINT } from "../../constants/ApiEndpoints";

interface Absence {
    id: number;
    start_date: string;
    end_date: string;
    reason: string;
    type: "sick" | "casual" | "annual" | string;
    status: "approved" | "pending" | "rejected" | string;
    reject_reason: string | null;
    employee: string;
    email: string;
}

interface AbsenceMeta {
    total: number;
    current_page: number;
    last_page: number;
}

interface AbsenceResult {
    data: Absence[];
    meta: AbsenceMeta;
}

const getAbsence = async (page: number): Promise<AbsenceResult> => {
    const res = await apiClient.get(`${ABSENCE_ENDPOINT}?page=${page}`);
    const nested = res.data?.data;

    if (!Array.isArray(nested?.data)) {
        throw new Error("Invalid API response: absence data is not an array");
    }

    return {
        data: nested.data,
        meta: nested.meta || { total: 0, current_page: 1, last_page: 1 },
    };
};

const useFetchAbsence = (page: number) => {
    return useQuery({
        queryKey: ["absence", page],
        queryFn: () => getAbsence(page),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchAbsence;
