import { useMutation } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

interface AddQuotePayload {
    name: string;
    project_id: number;
    file: File;
}

const addquote = async (quote: AddQuotePayload) => {
    const form = new FormData();
    form.append("name", quote.name);
    form.append("project_id", quote.project_id.toString());
    form.append("file", quote.file);

    const res = await apiClient.post("/api/dashboard/project/addQuote", form, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

const useAddQuote = () => {
    return useMutation({
        mutationFn: addquote,
    });
};

export default useAddQuote;
