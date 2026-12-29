// hooks/shifts/useUpdateShift.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { Shift } from "./showShift";

const updateShift = async (id: string, payload: Partial<Shift>) => {
    // assuming PATCH /shifts/:id accepts partial fields
    return apiClient.post(`/api/dashboard/shifts/update/${id}`, payload);
};

const useUpdateShift = (id: string) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: Partial<Shift>) => updateShift(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["shifts", id] });
            queryClient.invalidateQueries({ queryKey: ["shifts"] }); // refresh list page
        },
    });
};

export default useUpdateShift;
