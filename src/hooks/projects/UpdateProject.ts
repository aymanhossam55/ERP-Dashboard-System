import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { PROJECTS_ENDPOINT } from "../../constants/ApiEndpoints";

type ProjectStatus = "pending" | "in_progress" | "completed" | "canceled";

type UpdateProjectPayload = {
    id: number;
    name: string;
    start_date: string;
    deadline: string;
    employees: number[];
    departments: number[];
    notes: string;
    details: string;
    files?: File[]; // ✅ Optional
    status: ProjectStatus;
};

const updateProject = async (payload: UpdateProjectPayload) => {
    const formData = new FormData();
    formData.append("_method", "put");
    formData.append("name", payload.name);
    formData.append("start_date", payload.start_date);
    formData.append("deadline", payload.deadline);

    payload.employees.forEach((id) => formData.append("employees[]", id.toString()));
    payload.departments.forEach((id) => formData.append("departments[]", id.toString()));

    formData.append("notes", payload.notes);
    formData.append("details", payload.details);
    formData.append("status", payload.status);

    // ✅ Append files only if present
    if (payload.files && payload.files.length > 0) {
        payload.files.forEach((file) => formData.append("files[]", file));
    }

    const res = await apiClient.post(`${PROJECTS_ENDPOINT}/${payload.id}`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

const useUpdateProject = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateProject,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["projects"] });
        },
    });
};

export default useUpdateProject;
