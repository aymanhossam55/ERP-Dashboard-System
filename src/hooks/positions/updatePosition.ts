import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

interface UpdatePositionPayload {
    name: {
        en: string;
        ar: string;
    };
    parent_id: number | null;
}

const updatePosition = async (id: string, payload: UpdatePositionPayload) => {
    const formData = new FormData();
    formData.append("name[en]", payload.name.en);
    formData.append("name[ar]", payload.name.ar);

    if (payload.parent_id != null) {
        formData.append("parent_id", String(payload.parent_id));
    }

    const { data } = await apiClient.post(`/api/dashboard/positions/update/${id}`, formData);
    return data;
};

const useUpdatePosition = (id?: string) => {
    const queryClient = useQueryClient();

    return useMutation<any, AxiosError<{ message: string }>, UpdatePositionPayload>({
        mutationFn: (payload: UpdatePositionPayload) => updatePosition(id!, payload),
        onSuccess: () => {
            toast.success("Position updated successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["positions"] });
            queryClient.invalidateQueries({ queryKey: ["position", id] });
        },
    });
};

export default useUpdatePosition;
