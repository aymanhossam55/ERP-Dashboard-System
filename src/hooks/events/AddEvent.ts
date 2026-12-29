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

const addEvent = async (event: AddEventPayload) => {
    const form = new FormData();

    form.append("title[en]", event.title.en);
    form.append("title[ar]", event.title.ar);

    if (event.text?.en) form.append("text[en]", event.text.en);
    if (event.text?.ar) form.append("text[ar]", event.text.ar);

    if (event.btn_title?.en) form.append("btn_title[en]", event.btn_title.en);
    if (event.btn_title?.ar) form.append("btn_title[ar]", event.btn_title.ar);

    if (event.btn_url) form.append("btn_url", event.btn_url);
    if (typeof event.btn_active !== "undefined") {
        form.append("btn_active", String(event.btn_active));
    }


    if (event.background) {
        form.append("background", event.background);
    }

    if (event.icon) {
        form.append("icon", event.icon);
    }

    const res = await apiClient.post(EVENT_ENDPOINT, form, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

const useAddEvent = () => {
    return useMutation({
        mutationFn: addEvent,
    });
};

export default useAddEvent;