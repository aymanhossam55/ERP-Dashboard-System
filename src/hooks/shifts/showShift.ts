// hooks/shifts/useFetchShift.ts
import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

export interface Shift {
    id: number;
    title: { en: string; ar: string };
    date_from: string;
    date_to: string;
    time_from: string;
    time_to: string;
}

const fetchShift = async (id: string): Promise<Shift> => {
    const { data } = await apiClient.get(`/api/dashboard/shifts/show/${id}`);
    return data.data;
};

const useFetchShift = (id: string) =>
    useQuery({
        queryKey: ["shifts", id],
        queryFn: () => fetchShift(id),
        enabled: Boolean(id),
    });

export default useFetchShift;
