import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import apiClient from "../../utils/apiClient";

interface ShiftPayload {
    title: { en: string; ar: string };
    date_from: string; // YYYY-MM-DD
    date_to: string; // YYYY-MM-DD
    time_from: string; // HH:mm
    time_to: string; // HH:mm
}

const createShift = async (data: ShiftPayload) => {
    const res = await apiClient.post("/api/dashboard/shifts/create", data);
    return res.data;
};

const useAddShift = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: createShift,
        onSuccess: () => {
            toast.success("Shift created successfully", { position: "top-center" });
            queryClient.invalidateQueries({ queryKey: ["shifts"] });
            navigate("/all-shifts");
        },
    });
};

export default useAddShift;
