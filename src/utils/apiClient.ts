import axios from "axios";
import { useAuthStore } from "../Store/authStore";

const rawBaseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
// Normalize: remove trailing slashes so endpoint paths join correctly
const baseURL = rawBaseURL.replace(/\/+$/, "");

const apiClient = axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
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

