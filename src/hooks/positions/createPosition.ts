import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient"; // your axios instance
import { message } from "antd";
import { AxiosError } from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

// Define the input type
interface CreatePositionInput {
    name: {
        en: string;
        ar: string;
    };
    parent_id: number;
}

// Optional: Define response type if needed
interface PositionResponse {
    id: number;
    name: {
        en: string;
        ar: string;
    };
    parent_id: number;
}

const createPosition = async (data: CreatePositionInput): Promise<PositionResponse> => {
    const response = await apiClient.post("/api/dashboard/positions/create", data);
    return response.data;
};

const useCreatePosition = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    return useMutation<any, AxiosError<{ message: string }>, CreatePositionInput>({
        mutationFn: createPosition,
        onSuccess: () => {
            toast.success("Position created successfully", { position: "top-center" });
            navigate("/all-positions");
            queryClient.invalidateQueries({ queryKey: ["positions"] });
        },
        onError: () => {
            toast.error("Error creating position", { position: "top-center" });
        },
    });
};

export default useCreatePosition;
