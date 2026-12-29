import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import apiClient from "../../utils/apiClient";

interface MeetingInput {
    title: string;
    description: string;
    start_time: string;
    end_time: string;
    attendees: string[];
}

const createMeeting = async (meetingData: MeetingInput) => {
    const response = await apiClient.post("/api/frontend/meeting/create", meetingData);
    return response.data;
};

const useCreateMeeting = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    return useMutation<any, AxiosError<{ message: string }>, MeetingInput>({
        mutationFn: createMeeting,
        onSuccess: () => {
            toast.success("Meeting Created Successfully", {
                position: "top-center",
            });
            navigate("/meetings");
            queryClient.invalidateQueries({ queryKey: ["meetings"] });
        },
    });
};

export default useCreateMeeting;
