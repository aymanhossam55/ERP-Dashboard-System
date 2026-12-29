import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { PROJECTS_ENDPOINT } from "../../constants/ApiEndpoints";

interface Employee {
    id: number;
    name: string;
}

interface ProjectQuote {
    id: number;
    name: string;
    url: string;
}

interface ProjectInvoice {
    id: number;
    name: string;
    url: string;
}

interface Task {
    id: number;
    name: string;
    project: string;
    employees: Employee[];
    start_date: string;
    deadline: string;
    status: string;
}

export interface ProjectDetails {
    id: number;
    name: string;
    client: { name: string } | null;
    employees: Employee[];
    departments: string[];
    details: string | null;
    notes: string | null;
    start_date: string;
    deadline: string;
    status: string;
    files: string[];
    project_quotes: ProjectQuote[];
    project_invoices: ProjectInvoice[];
    tasks: Task[];
}

const fetchProjectDetails = async (id: number): Promise<ProjectDetails> => {
    const res = await apiClient.get<{ data: ProjectDetails }>(`${PROJECTS_ENDPOINT}/${id}`);
    console.log(res);

    return res.data.data;
};

const useProjectDetails = (id: number) => {
    return useQuery({
        queryKey: ["projectDetails", id],
        queryFn: () => fetchProjectDetails(id),
    });
};

export default useProjectDetails;
