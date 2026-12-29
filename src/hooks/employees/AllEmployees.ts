import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { EMPLOYEE_ENDPOINT } from "../../constants/ApiEndpoints";

interface Employee {
    id: number;
    name: string;
    email: string;
    department: {
        name: {
            en: string;
            ar: string;
        };
    };
    shift: string | null;
    imag: string;
}

interface EmployeeResponse {
    data: Employee[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

const getEmployees = async (page: number) => {
    const res = await apiClient.get(`${EMPLOYEE_ENDPOINT}`, {
        params: { page },
    });


    const employeesData = res.data.data;
    const employees = employeesData.data;
    const meta = employeesData.meta;

    if (!Array.isArray(employees)) {
        throw new Error("Invalid API response: employees is not an array");
    }

    return { data: employees, meta };
};

const useFetchEmployees = (page: number) => {
    return useQuery({
        queryKey: ["employees", page],
        queryFn: () => getEmployees(page),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 1,
    });
};

export default useFetchEmployees;
