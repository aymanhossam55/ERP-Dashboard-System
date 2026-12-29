import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { EMPLOYEE_ENDPOINT } from "../../constants/ApiEndpoints";

interface Employee {
    id: number;
    name: string;
    email: string;
    phone: string;
    imag: string;
    department: {
        id: number;
        name: {
            en: string;
            ar: string;
        };
    };
    shift: {
        id: number;
        title: {
            en: string;
            ar: string;
        };
        date_from: string;
        date_to: string;
        time_from: string;
        time_to: string;
    } | null;
    position: {
        id: number;
        name: {
            en: string;
            ar: string;
        };
        mangers: any;
    };
    branch: {
        id: number;
        name: {
            en: string;
            ar: string;
        };
        country: {
            id: number;
            name: {
                en: string;
                ar: string;
            };
            code: string;
        };
        city: {
            en: string;
            ar: string;
        };
        address: string;
        phone: string;
        email: string;
        annual_leave_days: number;
        normal_days: number;
        sick_days: number;
        long: string;
        lat: string;
    };
    salary: number;
    status: string;
    contract_type: string;
    marital_status: string;
    annual_leave_days: number;
    normal_days: number;
    sick_days: number;
    available_annual_leave_days: number;
    available_normal_days: number;
    available_sick_days: number;
    contract_start_date: string;
    contract_end_date: string;
    date_of_birth: string;
    nationality_id: number;
    roles: any[];
    permissions: string[];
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

const getEmployees = async (search: string = "", page: number = 1): Promise<EmployeeResponse> => {
    const res = await apiClient.get(`${EMPLOYEE_ENDPOINT}`, {
        params: {
            search: search || undefined,
            page,
        },
    });

    const employees = res.data.data.data;
    const meta = res.data.data.meta;

    if (!Array.isArray(employees)) {
        throw new Error("Invalid API response: employees is not an array");
    }

    return { data: employees, meta };
};

const useGetEmployee = (search: string = "", page: number = 1) => {
    return useQuery({
        queryKey: ["employees", search, page], // ✅ Include page in query key
        queryFn: () => getEmployees(search, page),
        refetchOnWindowFocus: false,
        retry: 3,
    });
};

export default useGetEmployee;
