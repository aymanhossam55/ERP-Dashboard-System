import { useMutation } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { AxiosError } from "axios";

interface AddTaskPayload {
    name: string;
    project_id: number;
    start_date: string;
    deadline: string;
    employees: number[];
    notes?: string;
    details?: string;
    files?: File[];
}

const addTask = async (task: AddTaskPayload) => {
    const formData = new FormData();

    formData.append("name", task.name);
    formData.append("project_id", task.project_id.toString());
    formData.append("start_date", task.start_date);
    formData.append("deadline", task.deadline);

    task.employees.forEach((id, index) => {
        formData.append(`employees[${index}]`, id.toString());
    });

    if (task.notes) formData.append("notes", task.notes);
    if (task.details) formData.append("details", task.details);

    if (task.files) {
        task.files.forEach((file, index) => {
            formData.append(`files[${index}]`, file);
        });
    }

    const res = await apiClient.post("/api/dashboard/tasks", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

const useAddTask = () => {
    return useMutation<any, AxiosError<{ message: string }>, AddTaskPayload>({
        mutationFn: addTask,
    });
};

export default useAddTask;
