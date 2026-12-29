import axios from "axios";
import { useAuthStore } from "../Store/authStore";

const apiClient = axios.create({
    // Main
    baseURL: "https://backenderp.tanfeethi.com.sa",
});

apiClient.interceptors.request.use((config) => {
    const { token } = useAuthStore.getState();
    const lang = localStorage.getItem("lang");
    if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
    }
    if (lang) {
        config.headers["Lang"] = lang;
    }
    return config;
});

export default apiClient;

