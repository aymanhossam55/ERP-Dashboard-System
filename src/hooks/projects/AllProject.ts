import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { PROJECTS_ENDPOINT } from "../../constants/ApiEndpoints";

interface Employee {
    id: number;
    name: string;
}

export interface Project {
    id: number;
    name: string;
    clientName: string;
    employees: Employee[];
    status: string;
    start_date: string;
    deadline: string;
}

interface ProjectMeta {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

interface ProjectApiResponse {
    data: {
        data: {
            id: number;
            name: string;
            client: {
                name: string;
            };
            employees: Employee[];
            start_date: string;
            deadline: string;
            status: string;
        }[];
        meta: ProjectMeta;
    };
}

const getProjects = async (page?: number, client_ids?: number[]): Promise<{ data: Project[]; meta: ProjectMeta }> => {
    const hasClientFilter = Array.isArray(client_ids) && client_ids.length > 0;

    const res = await apiClient.get<ProjectApiResponse>(PROJECTS_ENDPOINT, {
        params: {
            page,
            ...(hasClientFilter && { client_ids }),
        },
    });

    const rawProjects = res.data.data.data;
    const meta = res.data.data.meta;

    const projects: Project[] = rawProjects.map((proj) => ({
        id: proj.id,
        name: proj.name,
        clientName: proj.client?.name || "Unknown Client",
        employees: proj.employees,
        status: proj.status,
        start_date: proj.start_date,
        deadline: proj.deadline,
    }));


    return { data: projects, meta };
};

const useFetchProjects = (page?: number, client_ids?: number[]) => {
    return useQuery({
        queryKey: ["projects", page, client_ids],
        queryFn: () => getProjects(page, client_ids),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 1,
    });
};

export default useFetchProjects;
