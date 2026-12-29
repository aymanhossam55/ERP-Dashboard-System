import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import apiClient from "../../utils/apiClient";
import handlingErrorOnStatusCode from "../../utils/handlingErrorOnStatusCode";
import { useAuthStore } from "../../Store/authStore";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

// 1. Validation schema
const loginFormSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6, { message: "Password must be at least 6 characters" }),
    role: z.enum(["admin", "employee"]),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

// 2. Normalized structure for your app
interface NormalizedUser {
    id: number;
    name: string;
    email: string;
    access_token: string;
    imag: string;
    role?: string;
    permissions?: string[];
}

interface LoginResponse {
    data: any[];
    status: string;
    error: string;
    code: number;
}

const normalizeUser = (user: any): NormalizedUser => ({
    id: user.id,
    name: user.name,
    email: user.email,
    imag: user.imag ?? "",
    access_token: user.access_token,
    role: user.role, // ✅ Optional (mainly for employees)
    permissions: user.permissions, // ✅ Extract permissions if available
});

// 3. Try both login endpoints
const addUser = async (formData: LoginFormValues): Promise<NormalizedUser> => {
    const endpoint = formData.role === "admin" ? "/api/auth/login" : "/api/employee/auth/login";

    const res = await apiClient.post<LoginResponse>(endpoint, formData);

    const user = res.data.data[0];
    return normalizeUser(user);
};

// 4. Mutation hook
const useLogin = () => {
    const { login } = useAuthStore();
    const navigate = useNavigate();

    return useMutation<NormalizedUser, Error, LoginFormValues>({
        mutationFn: addUser,
        onSuccess: (user) => {
            const { access_token, ...userData } = user;
            login(userData, access_token); // ✅ Pass the full `user` object including permissions to Zustand
            toast.success("Successfully Logged In!", { position: "top-center" });
            navigate("/");
        },
        onError: (error) => {
            toast.error(handlingErrorOnStatusCode(error), { position: "top-center" });
        },
    });
};

export default useLogin;
