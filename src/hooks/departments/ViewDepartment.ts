import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

export interface DepartmentEmployeeShift {
    id: number;
    title: {
        en: string;
        ar: string;
    };
    date_from: string;
    date_to: string;
    time_from: string;
    time_to: string;
}

export interface DepartmentEmployee {
    id: number;
    name: string;
    email: string;
    imag: string;
    position: string;
    shift: DepartmentEmployeeShift | null;
}

export interface DepartmentEmployeeResponse {
    data: {
        data: DepartmentEmployee[];
        links: {
            first: string;
            last: string;
            prev: string | null;
            next: string | null;
        };
        meta: {
            current_page: number;
            from: number;
            last_page: number;
            links: {
                url: string | null;
                label: string;
                active: boolean;
            }[];
            path: string;
            per_page: number;
            to: number;
            total: number;
        };
    };
    status: string;
    error: string;
    code: number;
}

const getSelectedDepartments = async (page: number, DepartmentID: number): Promise<DepartmentEmployeeResponse> => {
    const res = await apiClient.get(`/api/dashboard/departments/${DepartmentID}/employees?page=${page}`);
    return res.data;
};

const useFetchSelectedDepartments = (page: number, DepartmentID: number) => {
    return useQuery({
        queryKey: ["department", page, DepartmentID],
        queryFn: () => getSelectedDepartments(page, DepartmentID),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchSelectedDepartments;
