import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { ARCHIVE_ENDPOINTADMIN, ARCHIVE_ENDPOINTEMPLOYEE } from "../../constants/ApiEndpoints";
import { useAuthStore } from "../../Store/authStore";

interface ArchiveItem {
    id: number;
    name: string;
    department: string;
    type: string;
    classification: string;
    file: string;
}

interface ArchiveMeta {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

interface ArchiveResponse {
    data: ArchiveItem[];
    meta: ArchiveMeta;
}

interface ArchiveFilters {
    classifications?: string[]; // e.g., ["public", "secret"]
    time_line?: string[]; // e.g., ["active", "medium_term"]
    types?: string[]; // e.g., ["leave_request", "invoice"]
}

const getArchive = async (page: number, searchValue: string, filters: ArchiveFilters): Promise<ArchiveResponse> => {
    const userRole = useAuthStore.getState().user?.role || "";

    // Use ARCHIVE_ENDPOINT2 if the role does NOT include 'admin'
    const endpoint = !userRole.toLowerCase().includes("admin") ? ARCHIVE_ENDPOINTEMPLOYEE : ARCHIVE_ENDPOINTADMIN;

    const payload: any = {
        limit: 10,
        page,
    };

    if (searchValue) payload.name = searchValue;
    if (filters.classifications?.[0]) payload.classification = filters.classifications[0];
    if (filters.time_line?.[0]) payload.time_line = filters.time_line[0];
    if (filters.types?.[0]) payload.type = filters.types[0];


    const res = await apiClient.post(endpoint, payload, {
        headers: { "Content-Type": "application/json" },
    });

    const archiveData = res.data.data;
    const items = archiveData.data;
    const meta = archiveData.meta;

    if (!Array.isArray(items)) throw new Error("Invalid API response: data is not an array");

    return { data: items, meta };
};

const useFetchArchive = (page: number, searchValue: string, filters: ArchiveFilters) => {
    return useQuery({
        queryKey: ["archive", page, searchValue, filters], // triggers refetch when any change
        queryFn: () => getArchive(page, searchValue, filters),
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 1, // 1 minute
    });
};

export default useFetchArchive;
