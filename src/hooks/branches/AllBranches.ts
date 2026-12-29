// hooks/useFetchBranches.ts
import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { BRANCHES_ENDPOINT } from "../../constants/ApiEndpoints";

interface Localized {
    en: string;
    ar: string;
}

interface Country {
    id: number;
    name: Localized;
    code: string;
}

export interface Branch {
    id: number;
    name: Localized;
    country: Country;
    shift: string | null;
    city: Localized;
    address?: string | null;
    phone?: string | null;
    email?: string | null;
    annual_leave_days: number;
    normal_days: number;
    sick_days: number;
    long?: string | number | null;
    lat?: string | number | null;
}

interface BranchResponse {
    data: Branch[];
    status: string; // "success"
    error: string;
    code: number; // 200
}

const getBranches = async (): Promise<Branch[]> => {
    const res = await apiClient.get<BranchResponse>(BRANCHES_ENDPOINT);

    const branches = res.data?.data;

    if (!Array.isArray(branches)) {
        throw new Error("Invalid API response: data is not an array");
    }

    return branches;
};

const useFetchBranches = () =>
    useQuery({
        queryKey: ["branches"],
        queryFn: getBranches,
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });

export default useFetchBranches;
