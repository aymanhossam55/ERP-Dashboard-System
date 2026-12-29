import { useMutation } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";

interface AddAdminPayload {
    name: string;
    email: string;
    password: string;
}

const addAdmin = async (adminPayload: AddAdminPayload) => {
    const formData = new FormData();
    formData.append("name", adminPayload.name);
    formData.append("email", adminPayload.email);
    formData.append("password", adminPayload.password);

    const res = await apiClient.post(`/api/dashboard/auth/store`, adminPayload);
    return res.data;
};

const useAddAdmin = () => {
    return useMutation({
        mutationFn: addAdmin,
    });
};

export default useAddAdmin;
