import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { MEETINGS_ENDPOINT } from "../../constants/ApiEndpoints";

export interface Organizer {
    id: number;
    name: string;
    type: string;
}

export interface Meeting {
    id: number;
    title: string;
    description: string;
    start_time: string;
    end_time: string;
    google_meet_link: string;
    attendees: string[];
    organizer: Organizer;
}

export interface PaginationLinks {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
}

export interface PaginationMeta {
    current_page: number;
    from: number;
    last_page: number;
    per_page: number;
    to: number;
    total: number;
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
}

interface RawMeetingsResponse {
    data: {
        data: Meeting[];
        links: PaginationLinks;
        meta: PaginationMeta;
    };
    status: string;
    error: string;
    code: number;
}

export interface MeetingsResponse {
    meetings: Meeting[];
    pagination: {
        links: PaginationLinks;
        meta: PaginationMeta;
    };
}

// 👇 Support optional pagination query param
const getMeetings = async (start_time?: string, page: number = 1): Promise<MeetingsResponse> => {
    const response = await apiClient.get<RawMeetingsResponse>(MEETINGS_ENDPOINT, {
        params: {
            ...(start_time && { start_time }),
            page,
        },
    });

    return {
        meetings: response.data.data.data,
        pagination: {
            links: response.data.data.links,
            meta: response.data.data.meta,
        },
    };
};

const useFetchMeetings = (start_time?: string, page: number = 1) => {
    const isFiltered = !!start_time;

    return useQuery<MeetingsResponse>({
        queryKey: isFiltered ? ["meetings", start_time, page] : ["meetings", page],
        queryFn: () => getMeetings(start_time, page),
        enabled: isFiltered ? !!start_time : true,
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchMeetings;
