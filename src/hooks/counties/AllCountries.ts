// hooks/useFetchCountries.ts
import { useQuery } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { COUNTRIES_ENDPOINT } from "../../constants/ApiEndpoints";

interface Localized {
    en: string;
    ar: string;
}

export interface Country {
    id: number;
    name: Localized;
    code: string;
}

interface CountryResponse {
    data: Country[];
    status: string;
    error: string;
    code: number;
}

const getCountries = async (): Promise<Country[]> => {
    const res = await apiClient.get<CountryResponse>(COUNTRIES_ENDPOINT);

    const countries = res.data?.data;

    if (!Array.isArray(countries)) {
        throw new Error("Invalid API response: data is not an array");
    }

    return countries;
};

const useFetchCountries = () =>
    useQuery({
        queryKey: ["countries"],
        queryFn: getCountries,
        refetchOnWindowFocus: false,
        retry: 3,
        staleTime: 1000 * 60 * 5,
    });

export default useFetchCountries;
