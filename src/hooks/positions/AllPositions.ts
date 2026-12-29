import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { POSITIONS_ENDPOINT } from "../../constants/ApiEndpoints";

interface Position {
    id: number;
    name: {
        en: string;
        ar: string;
    };
    mangers: Position | null;
}

interface PositionResponse {
    data: Position[];
}

const getPositions = async (): Promise<Position[]> => {
    const res = await apiClient.get<PositionResponse>(POSITIONS_ENDPOINT);

    const positions = res.data?.data;

    if (!Array.isArray(positions)) {
        throw new Error("Invalid API response: positions is not an array");
    }

    return positions;
};

const useFetchPositions = () => {
    return useQuery({
        queryKey: ["positions"],
        queryFn: getPositions,
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });
};

export default useFetchPositions;
