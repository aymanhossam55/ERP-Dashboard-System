import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { DEPARTMENT_ENDPOINT } from "../../constants/ApiEndpoints";

interface Shift {
    id: number;
    title: { en: string; ar: string };
    date_from: string;
    date_to: string;
    time_from: string;
    time_to: string;
}

interface Employee {
    id: number;
    name: string;
    email: string;
    imag: string;
    position: string;
    shift: Shift | null;
}

interface Department {
    id: number;
    name: { en: string; ar: string };
    employees: Employee[];
}

interface DepartmentResponse {
    data: Department[];
    status: string;
    error: string;
    code: number;
}

const getDepartments = async (): Promise<Department[]> => {
    const res = await apiClient.get(DEPARTMENT_ENDPOINT);

    const departments = res.data?.data?.data;

    if (!Array.isArray(departments)) {
        throw new Error("Invalid API response: departments is not an array");
    }

    return departments;
};

const useFetchDepartments = () => {
    return useQuery({
        queryKey: ["departments"],
        queryFn: getDepartments,
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchDepartments;
