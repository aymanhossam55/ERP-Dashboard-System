import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

type QuotePayload = {
    project_id: number;
    name: string;
    file: File;
};

const addQuote = async ({ project_id, name, file }: QuotePayload) => {
    const formData = new FormData();
    formData.append("project_id", project_id.toString());
    formData.append("name", name);
    formData.append("file", file);

    const res = await apiClient.post(`/api/dashboard/project/addQuote`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

const useAddQuote = (projectId: number) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: addQuote,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["projectDetails", projectId] });
        },
    });
};

export default useAddQuote;