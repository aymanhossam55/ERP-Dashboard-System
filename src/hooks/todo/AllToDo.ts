import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { TODOS_ENDPOINT } from "../../constants/ApiEndpoints";

interface Task {
    id: number;
    title: string;
    due_date: string;
    priority: "low" | "medium" | "high";
    category: string;
    description: string;
    status: "pending" | "completed";
    created_by: number;
    created_at: string;
    updated_at: string;
}

interface TodoStats {
    total_tasks: number;
    total_completed: number;
    total_pending: number;
}

interface TodoResponse {
    data: {
        tasks: Task[];
        stats: TodoStats;
    };
}

const getTodos = async (): Promise<TodoResponse> => {
    const res = await apiClient.get(TODOS_ENDPOINT);
    return res.data;
};

const useFetchTodos = () => {
    return useQuery({
        queryKey: ["todos"],
        queryFn: getTodos,
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchTodos;
