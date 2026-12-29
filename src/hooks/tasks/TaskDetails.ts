import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { TASKS_ENDPOINT } from "../../constants/ApiEndpoints";

export interface TaskEmployee {
    id: number;
    name: string;
}

export interface TaskFile {
    url: string;
}

export interface TaskClient {
    id: number;
    name: string;
    email: string;
    phone: string;
    gender: string;
    country: string;
    employee: any;
    type: string;
    image: string;
}

export interface TaskProject {
    id: number;
    name: string;
    client: TaskClient;
    employees: TaskEmployee[];
    start_date: string;
    deadline: string;
    status: string;
    tasks: TaskSummary[];
}

export interface TaskSummary {
    id: number;
    name: string;
    project: string;
    employees: TaskEmployee[];
    start_date: string;
    deadline: string;
    status: string;
}

export interface TaskDetails {
    id: number;
    name: string;
    project: TaskProject;
    employees: TaskEmployee[];
    details: string | null;
    notes: string | null;
    start_date: string;
    deadline: string;
    status: string;
    files: string[];
}

export interface TaskDetailsResponse {
    data: TaskDetails;
    status: string;
    error: string;
    code: number;
}

const getTaskDetails = async (id: number): Promise<TaskDetailsResponse> => {
    const res = await apiClient.get(`${TASKS_ENDPOINT}/${id}`);
    return res.data;
};

const useFetchTaskDetails = (id: number) => {
    return useQuery({
        queryKey: ["taskDetails", id],
        queryFn: () => getTaskDetails(id),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
        enabled: !!id,
    });
};

export default useFetchTaskDetails;