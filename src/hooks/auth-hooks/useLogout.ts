import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../Store/authStore";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";

const useLogout = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { logout, user } = useAuthStore();
    const queryClient = useQueryClient(); // ✅ Move this outside

    const handleLogout = async () => {
        setLoading(true);
        try {
            const isAdmin = user?.role?.includes("admin");
            const endpoint = isAdmin ? "/api/auth/logout" : "/api/employee/auth/logout";
            await apiClient.post(endpoint);

            logout(); // Clear Zustand state
            await queryClient.clear(); // Clear React Query cache
            toast.success("Successfully Logged Out!", { position: "top-center" });
            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
            toast.error("Logout failed", { position: "top-center" });
        } finally {
            setLoading(false);
        }
    };

    return { handleLogout, loading };
};

export default useLogout;
