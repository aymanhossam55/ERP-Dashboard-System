import { useMutation } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { EVENT_ENDPOINT } from "../../constants/ApiEndpoints";

export interface AddEventPayload {
    title: {
        en: string;
        ar: string;
    };
    text?: {
        en?: string;
        ar?: string;
    };
    btn_title?: {
        en?: string;
        ar?: string;
    };
    btn_url?: string;
    btn_active?: number;
    background?: File;
    icon?: File;
}

const updateEvent = async ({
    id,
    data,
}: {
    id: number;
    data: AddEventPayload;
}) => {
    const form = new FormData();

    form.append("_method", "put");
    form.append("title[en]", data.title.en);
    form.append("title[ar]", data.title.ar);

    form.append("text[en]", "Static English Text");
    form.append("text[ar]", "نص ثابت بالعربية");

    form.append("btn_title[en]", "Read More");
    form.append("btn_title[ar]", "اقرأ المزيد");

    form.append("btn_url", "https://example.com");
    form.append("btn_active", "1");

    if (data.background) {
        form.append("background", data.background);
    }

    const res = await apiClient.post(`${EVENT_ENDPOINT}/${id}`, form, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

const useUpdateEvent = () => {
    return useMutation({
        mutationFn: updateEvent,
    });
};

export default useUpdateEvent;