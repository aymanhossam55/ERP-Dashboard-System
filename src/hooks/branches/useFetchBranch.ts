// hooks/branches/useFetchBranch.ts
import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

export interface BranchShift {
    id: number;
    title: { en: string; ar: string };
    start_time: string;
    end_time: string;
}

export interface Branch {
    id: number;
    name: { en: string; ar: string };
    country: {
        id: number;
        name: { en: string; ar: string };
        code: string;
    };
    city: { en: string; ar: string };
    phone: string;
    email: string;
    address: string | null;
    annual_leave_days: number;
    normal_days: number;
    sick_days: number;
    long: number | null;
    lat: number | null;
    shift: BranchShift | null;
}

export interface BranchResponse {
    data: Branch;
    status: string;
    error: string;
    code: number;
}

const getBranch = async (id: number): Promise<BranchResponse> => {
    const res = await apiClient.get<BranchResponse>(`/api/dashboard/branches/show/${id}`);
    return res.data;
};

const useFetchBranch = (id: number) =>
    useQuery({
        queryKey: ["branch", id],
        queryFn: () => getBranch(id),
        enabled: !!id,
        retry: 3,
        refetchOnWindowFocus: false,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

export default useFetchBranch;
