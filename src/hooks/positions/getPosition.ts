import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

const getPositionById = async (id: string) => {
    const { data } = await apiClient.get(`api/dashboard/positions/show/${id}`);

    return data.data;
};

const useGetPositionById = (id?: string) => {
    return useQuery({
        queryKey: ["position", id],
        queryFn: () => getPositionById(id!),
        enabled: !!id,
    });
};

export default useGetPositionById;
