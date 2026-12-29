import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

// Interfaces for the API Response

export interface TaskEmployee {
    id: number;
    name: string;
}

export interface TaskItem {
    id: number;
    name: string;
    project: string;
    employees: TaskEmployee[];
    start_date: string;
    deadline: string;
    status: "pending" | "completed" | "in_progress";
}

export interface PaginationLinks {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
}

export interface PaginationMeta {
    current_page: number;
    from: number;
    last_page: number;
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
    path: string;
    per_page: number;
    to: number;
    total: number;
}

export interface TasksData {
    data: TaskItem[];
    links: PaginationLinks;
    meta: PaginationMeta;
}

export interface TasksResponse {
    data: TasksData;
    status: string; // "success"
    error: string; // ""
    code: number; // 200
}

// Function to fetch tasks with optional status filtering
const getFilteredTasks = async (status?: string): Promise<TasksResponse> => {
    const res = await apiClient.get(`/api/dashboard/tasks`, {
        params: status ? { status } : {}, // ?status=pending | completed | in_progress
    });
    return res.data;
};

// React Query hook for fetching tasks
const useFilteredTasks = (status?: string) => {
    return useQuery<TasksResponse>({
        queryKey: ["FilteredTasks", status],
        queryFn: () => getFilteredTasks(status),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
        enabled: true, // always enabled; you can adjust if you need conditional fetching
    });
};

export default useFilteredTasks;
