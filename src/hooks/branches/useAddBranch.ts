import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import apiClient from "../../utils/apiClient";

interface LocalizedString {
    en: string;
    ar: string;
}

interface BranchInput {
    name: LocalizedString;
    country_id: number;
    city: LocalizedString;
    phone: string;
    address: string;
    email: string;

    annual_leave_days: number;
    normal_days: number;
    sick_days: number;

    long: number; // longitude
    lat: number; // latitude

    shift_id: number;
}

const createBranch = async (data: BranchInput) => {
    const res = await apiClient.post("/api/dashboard/branches/create", data);
    return res.data;
};

const useCreateBranch = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: createBranch,

        onSuccess: () => {
            toast.success("Branch created successfully", { position: "top-center" });

            // invalidate branch list so it refetches with the new record
            queryClient.invalidateQueries({ queryKey: ["branches"] });

            // redirect user
            navigate("/all-branches");
        },

        onError: (err: unknown) => {
            toast.error("Something went wrong while creating the branch. Please try again.", { position: "top-center" });
            console.error(err);
        },
    });
};

export default useCreateBranch;
