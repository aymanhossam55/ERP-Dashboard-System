import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { PROJECTS_ENDPOINT } from "../../constants/ApiEndpoints";
import { AxiosError } from "axios";

type ProjectPayload = {
    name: string;
    client_id: number;
    start_date: string;
    deadline: string;
    employees: number[];
    departments: number[];
    notes: string;
    details: string;
    files?: File[];
};

const addProject = async (payload: ProjectPayload) => {
    const formData = new FormData();
    formData.append("name", payload.name);
    formData.append("client_id", payload.client_id.toString());
    formData.append("start_date", payload.start_date);
    formData.append("deadline", payload.deadline);

    payload.employees.forEach((id) => formData.append("employees[]", id.toString()));
    payload.departments.forEach((id) => formData.append("departments[]", id.toString()));

    formData.append("notes", payload.notes);
    formData.append("details", payload.details);

    // ✅ Only append files if they exist and are not empty
    if (payload.files && payload.files.length > 0) {
        payload.files.forEach((file) => formData.append("files[]", file));
    }

    const res = await apiClient.post(PROJECTS_ENDPOINT, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

const useAddProject = () => {
    const queryClient = useQueryClient();

    return useMutation<any, AxiosError<{ message: string }>, ProjectPayload>({
        mutationFn: addProject,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["projects"] });
        },
    });
};

export default useAddProject;
