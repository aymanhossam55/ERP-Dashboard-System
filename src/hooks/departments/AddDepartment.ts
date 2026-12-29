import { useMutation } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

interface AddDepartmentPayload {
    name: {
        en: string;
        ar: string;
    };
}

const addDepartment = async (department: AddDepartmentPayload) => {
    const formData = new FormData();
    formData.append("name", department.name.en);

    const res = await apiClient.post(`/api/dashboard/departments/create`, department);
    return res.data;
};

const useAddDepartment = () => {
    return useMutation({
        mutationFn: addDepartment,
        onSuccess: () => {
            toast.success("Department added successfully", { position: "top-center" });
        },
    });
};

export default useAddDepartment;
