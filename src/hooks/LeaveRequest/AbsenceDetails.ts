import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { ABSENCE_ENDPOINT } from "../../constants/ApiEndpoints";

export interface AbsenceDetails {
    id: number;
    start_date: string;
    end_date: string;
    reason: string;
    attachments: string;
    type: string;
    status: string;
    reject_reason: string;
    manager: string;
    employee: string;
    employee_id: number;
    email: string;
}

export interface AbsenceDetailsResponse {
    data: AbsenceDetails;
    status: string;
    error: string;
    code: number;
}

const getAbsenceDetails = async (id: number): Promise<AbsenceDetailsResponse> => {
    const res = await apiClient.get(`${ABSENCE_ENDPOINT.replace("/list", "")}/show/${id}`);
    return res.data;
};

const useFetchAbsenceDetails = (id: number) => {
    return useQuery({
        queryKey: ["absenceRequest", id],
        queryFn: () => getAbsenceDetails(id),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchAbsenceDetails;
