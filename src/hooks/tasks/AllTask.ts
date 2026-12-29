import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

const TASKS_ENDPOINT = "/api/dashboard/tasks";

interface Employee {
    id: number;
    name: string;
}

interface Task {
    id: number;
    name: string;
    project: string;
    employees: Employee[];
    start_date: string;
    deadline: string;
    status: string;
}

interface TaskResponse {
    data: Task[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

const getTasks = async (page: number): Promise<TaskResponse> => {
    const res = await apiClient.get(TASKS_ENDPOINT, {
        params: { page },
    });


    const tasksData = res.data.data;
    const rawTasks = tasksData.data;
    const meta = tasksData.meta;

    if (!Array.isArray(rawTasks)) {
        throw new Error("Invalid API response: tasks is not an array");
    }

    const tasks: Task[] = rawTasks.map((task: any) => ({
        id: task.id,
        name: task.name,
        project: task.project,
        employees: task.employees ?? [],
        start_date: task.start_date,
        deadline: task.deadline,
        status: task.status,
    }));

    return { data: tasks, meta };
};

const useFetchTasks = (page: number) => {
    return useQuery({
        queryKey: ["tasks", page],
        queryFn: () => getTasks(page),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 1,
    });
};

export default useFetchTasks;
