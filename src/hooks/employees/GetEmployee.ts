import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

interface ApiResponse {
    data: Employee;
    status: string;
    error: string;
    code: number;
}

interface Employee {
    id: number;
    name: string;
    email: string;
    phone: string;
    imag: string;
    attachments: any[];
    branch: Branch;
    department: Department;
    position: Position;
    shift: Shift;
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
    date_of_birth: string | null;
    nationality_id: number | null;
    roles: any[];
    permissions: any[];
}

interface Branch {
    id: number;
    name: LocalizedString;
    country: Country;
    shift: any;
    city: LocalizedString;
    address: string;
    phone: string;
    email: string;
    annual_leave_days: number;
    normal_days: number;
    sick_days: number;
    long: string;
    lat: string;
}

interface Country {
    id: number;
    name: LocalizedString;
    code: string;
}

interface Department {
    id: number;
    name: LocalizedString;
}

interface Position {
    id: number;
    name: LocalizedString;
    mangers: Manager | null;
}

interface Manager {
    id: number;
    name: LocalizedString;
    mangers: Manager | null;
}

interface Shift {
    id: number;
    title: LocalizedString;
    date_from: string;
    date_to: string;
    time_from: string;
    time_to: string;
}

interface LocalizedString {
    en: string;
    ar: string;
}

const getCurrentEmployee = async (employeeID: string): Promise<Employee> => {
    const res = await apiClient.get<ApiResponse>(`api/dashboard/employees/show/${employeeID}`);
    return res.data.data;
};

const useFetchCurrentEmployee = (employeeID: string) => {
    return useQuery({
        queryKey: ["Current_employee", employeeID],
        queryFn: () => getCurrentEmployee(employeeID),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 1,
    });
};

export default useFetchCurrentEmployee;
