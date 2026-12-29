import { useNavigate, useParams } from "react-router-dom";
import useProjectDetails from "../../hooks/projects/ProjectDetails";
import { Button, DatePicker, Form, Input, Select, Spin, Upload } from "antd";
import useFetchDepartments from "../../hooks/departments/AllDepartment";
import useGetEmployee from "../../hooks/employees/useGetEmployee";
import { useDebounce } from "@uidotdev/usehooks";
import { useEffect, useState } from "react";
import { UploadOutlined, CalendarOutlined, TeamOutlined, ProjectOutlined, FileTextOutlined, UserOutlined, BankOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import useUpdateProject from "../../hooks/projects/UpdateProject";
import { toast } from "react-toastify";
import Loader from "../../components/reuse/Loader";

const { Option } = Select;

type Employee = {
    id: number;
    name: string;
};

const UpdateProject = () => {
    const { id } = useParams(); // string | undefined
    const projectId = id ? Number(id) : undefined;
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const { data: currentProjectData, isLoading: ProjectDataLoading } = useProjectDetails(Number(projectId));
    const { data: departmentsData, isLoading: loadingDepartments } = useFetchDepartments();
    const { mutate: updateProject, isPending } = useUpdateProject();

    const [employeeSearchText, setEmployeeSearchText] = useState("");
    const debouncedEmployeeSearch = useDebounce(employeeSearchText, 500);
    const { data: employeesData, isLoading: loadingEmployees } = useGetEmployee(debouncedEmployeeSearch);

    const [selectedEmployees, setSelectedEmployees] = useState<Employee[]>([]);

    // Remove employee by clicking X
    const removeEmployee = (id: number) => {
        const updated = selectedEmployees.filter((e) => e.id !== id);
        setSelectedEmployees(updated);
        form.setFieldsValue({ employees: updated.map((e) => e.id) });
    };

    useEffect(() => {
        if (currentProjectData) {
            form.setFieldsValue({
                name: currentProjectData.name,
                status: currentProjectData.status,
                departments: currentProjectData.departments
                    ?.map((depName) => departmentsData?.find((d) => d.name.en === depName)?.id)
                    .filter(Boolean),
                employees: currentProjectData.employees?.map((emp) => emp.id),
                start_date: dayjs(currentProjectData.start_date),
                deadline: dayjs(currentProjectData.deadline),
                notes: currentProjectData.notes,
                details: currentProjectData.details,
            });

            if (currentProjectData.employees?.length) {
                setSelectedEmployees(currentProjectData.employees);
            }
        }
    }, [currentProjectData, departmentsData, form]);

    const handleSubmit = (values: any) => {
        // Validate and convert projectId
        if (!projectId || isNaN(Number(projectId))) {
            toast.error("Invalid project ID");
            return;
        }

        const payload = {
            id: Number(projectId),
            name: values.name,
            start_date: values.start_date?.format("YYYY-MM-DD"),
            deadline: values.deadline?.format("YYYY-MM-DD"),
            employees: values.employees,
            departments: values.departments,
            notes: values.notes,
            details: values.details,
            status: values.status,
            files: values.files?.map((fileObj: any) => fileObj.originFileObj) || [],
        };

        console.log(payload);

        updateProject(payload, {
            onSuccess: () => {
                toast.success("Project updated successfully", { position: "top-center" });
                navigate("/projects");
            },
            onError: () => {
                toast.error("Failed to update project", { position: "top-center" });
            },
        });
    };
    if (ProjectDataLoading) {
        return (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/90 backdrop-blur-sm">
                <Loader />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-8">
            <div className="mx-auto">
                {/* Header Section */}
                <div className="mb-8 rounded-3xl bg-white p-8 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500">
                            <ProjectOutlined className="text-2xl text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-semibold text-gray-900">Update Project</h1>
                            <p className="mt-1 text-gray-600">Modify project details and configurations</p>
                        </div>
                    </div>
                </div>

                {/* Form Container */}
                <div className="space-y-8">
                    <Form
                        layout="vertical"
                        form={form}
                        onFinish={handleSubmit}
                        className="space-y-8"
                    >
                        {/* Client Information Card */}
                        <div className="rounded-3xl bg-white p-8 shadow-sm">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100">
                                    <UserOutlined className="text-green-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900">Client Information</h3>
                            </div>
                            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                                <span className="font-medium text-gray-800">{currentProjectData?.client?.name}</span>
                            </div>
                        </div>

                        {/* Basic Project Information */}
                        <div className="rounded-3xl bg-white p-8 shadow-sm">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
                                    <ProjectOutlined className="text-blue-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900">Project Details</h3>
                            </div>

                            <div className="grid gap-6 md:grid-cols-2">
                                {/* Project Name */}
                                <Form.Item
                                    label={<span className="text-sm font-medium text-gray-700">Project Name</span>}
                                    name="name"
                                    rules={[{ required: true, message: "Please enter project name" }]}
                                >
                                    <Input
                                        placeholder="Enter project name"
                                        size="large"
                                        className="rounded-xl border-gray-300 focus:border-blue-500 focus:shadow-sm"
                                    />
                                </Form.Item>

                                {/* Status */}
                                <Form.Item
                                    label={<span className="text-sm font-medium text-gray-700">Status</span>}
                                    name="status"
                                >
                                    <Select
                                        placeholder="Enter project status"
                                        size="large"
                                        className="rounded-xl"
                                    >
                                        <Option value="pending">
                                            <div className="flex items-center gap-2">
                                                <div className="h-2 w-2 rounded-full bg-yellow-400"></div>
                                                Pending
                                            </div>
                                        </Option>
                                        <Option value="in_progress">
                                            <div className="flex items-center gap-2">
                                                <div className="h-2 w-2 rounded-full bg-blue-400"></div>
                                                In Progress
                                            </div>
                                        </Option>
                                        <Option value="completed">
                                            <div className="flex items-center gap-2">
                                                <div className="h-2 w-2 rounded-full bg-green-400"></div>
                                                Completed
                                            </div>
                                        </Option>
                                        <Option value="canceled">
                                            <div className="flex items-center gap-2">
                                                <div className="h-2 w-2 rounded-full bg-red-400"></div>
                                                Canceled
                                            </div>
                                        </Option>
                                    </Select>
                                </Form.Item>
                            </div>
                        </div>

                        {/* Departments Section */}
                        <div className="rounded-3xl bg-white p-8 shadow-sm">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100">
                                    <BankOutlined className="text-purple-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900">Departments</h3>
                            </div>

                            <Form.Item
                                label={<span className="text-sm font-medium text-gray-700">Select Departments</span>}
                                name="departments"
                                rules={[{ required: true, message: "Please select departments" }]}
                            >
                                <Select
                                    mode="multiple"
                                    showSearch
                                    placeholder="Select departments"
                                    loading={loadingDepartments}
                                    optionFilterProp="children"
                                    size="large"
                                    className="rounded-xl"
                                >
                                    {(departmentsData || []).map((dep) => (
                                        <Option
                                            key={dep.id}
                                            value={dep.id}
                                        >
                                            {dep.name.en}
                                        </Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </div>

                        {/* Team Members Section */}
                        <div className="rounded-3xl bg-white p-8 shadow-sm">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100">
                                    <TeamOutlined className="text-indigo-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900">Team Members</h3>
                            </div>

                            <Form.Item
                                label={<span className="text-sm font-medium text-gray-700">Select Team Members</span>}
                                name="employees"
                                rules={[{ required: true, message: "Please select employees" }]}
                            >
                                <>
                                    <Select
                                        mode="multiple"
                                        showSearch
                                        placeholder="Select employees"
                                        size="large"
                                        className="rounded-xl"
                                        loading={loadingEmployees}
                                        filterOption={false}
                                        onSearch={(value) => setEmployeeSearchText(value)}
                                        notFoundContent={loadingEmployees ? <Spin size="small" /> : "No employees found"}
                                        value={selectedEmployees.map((e) => e.id)}
                                        onChange={(values: number[]) => {
                                            const existingIds = new Set(selectedEmployees.map((e) => e.id));
                                            const newSelected = (employeesData?.data || []).filter(
                                                (emp) => values.includes(emp.id) && !existingIds.has(emp.id),
                                            );

                                            const merged = [...selectedEmployees, ...newSelected].filter((emp) => values.includes(emp.id));

                                            setSelectedEmployees(merged);
                                            form.setFieldsValue({ employees: values });
                                        }}
                                        options={(employeesData?.data || []).map((emp) => ({
                                            label: emp.name,
                                            value: emp.id,
                                        }))}
                                    />

                                    {selectedEmployees.length > 0 && (
                                        <div className="mt-6">
                                            <div className="mb-3 text-sm font-medium text-gray-700">Selected Team Members:</div>
                                            <div className="flex flex-wrap gap-3">
                                                {selectedEmployees.map((emp) => (
                                                    <div
                                                        key={emp.id}
                                                        className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3"
                                                    >
                                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500">
                                                            <span className="text-sm font-medium text-white">{emp.name.charAt(0).toUpperCase()}</span>
                                                        </div>
                                                        <span className="font-medium text-gray-700">{emp.name}</span>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeEmployee(emp.id)}
                                                            className="flex h-6 w-6 items-center justify-center rounded-full text-gray-400 hover:bg-gray-200 hover:text-red-500"
                                                        >
                                                            ×
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </>
                            </Form.Item>
                        </div>

                        {/* Timeline Section */}
                        <div className="rounded-3xl bg-white p-8 shadow-sm">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100">
                                    <CalendarOutlined className="text-orange-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900">Project Timeline</h3>
                            </div>

                            <div className="grid gap-6 md:grid-cols-2">
                                <Form.Item
                                    label={<span className="text-sm font-medium text-gray-700">Start Date</span>}
                                    name="start_date"
                                    rules={[{ required: true, message: "Please select start date" }]}
                                >
                                    <DatePicker
                                        format="YYYY-MM-DD"
                                        size="large"
                                        className="w-full rounded-xl border-gray-300 focus:border-orange-500"
                                    />
                                </Form.Item>

                                <Form.Item
                                    label={<span className="text-sm font-medium text-gray-700">Deadline</span>}
                                    name="deadline"
                                    rules={[{ required: true, message: "Please select deadline" }]}
                                >
                                    <DatePicker
                                        format="YYYY-MM-DD"
                                        size="large"
                                        className="w-full rounded-xl border-gray-300 focus:border-orange-500"
                                    />
                                </Form.Item>
                            </div>
                        </div>

                        {/* Additional Information */}
                        <div className="rounded-3xl bg-white p-8 shadow-sm">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
                                    <FileTextOutlined className="text-gray-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900">Additional Information</h3>
                            </div>

                            <div className="grid gap-6 md:grid-cols-2">
                                <Form.Item
                                    label={<span className="text-sm font-medium text-gray-700">Notes</span>}
                                    name="notes"
                                >
                                    <Input.TextArea
                                        rows={4}
                                        placeholder="Any additional notes..."
                                        className="rounded-xl border-gray-300 focus:border-gray-500"
                                    />
                                </Form.Item>

                                <Form.Item
                                    label={<span className="text-sm font-medium text-gray-700">Details</span>}
                                    name="details"
                                >
                                    <Input.TextArea
                                        rows={4}
                                        placeholder="Project details..."
                                        className="rounded-xl border-gray-300 focus:border-gray-500"
                                    />
                                </Form.Item>
                            </div>
                        </div>

                        {/* File Upload Section */}
                        <div className="rounded-3xl bg-white p-8 shadow-sm">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
                                    <UploadOutlined className="text-blue-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900">Project Files</h3>
                            </div>

                            <Form.Item
                                name="files"
                                valuePropName="fileList"
                                getValueFromEvent={(e) => e.fileList}
                            >
                                <Upload
                                    multiple
                                    beforeUpload={() => false}
                                    className="w-full"
                                >
                                    <div className="flex h-32 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 transition-colors hover:border-blue-400 hover:bg-blue-50">
                                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                                            <UploadOutlined className="text-xl text-blue-600" />
                                        </div>
                                        <div className="text-center">
                                            <span className="block font-medium text-gray-700">Click to upload PDF files</span>
                                            <span className="text-sm text-gray-500">or drag and drop</span>
                                        </div>
                                    </div>
                                </Upload>
                            </Form.Item>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-end space-x-4 rounded-3xl bg-white p-8 shadow-sm">
                            <Button
                                size="large"
                                onClick={() => navigate("/projects")}
                                className="h-12 rounded-xl border border-gray-300 px-8 font-medium text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="primary"
                                htmlType="submit"
                                loading={isPending}
                                size="large"
                                className="h-12 rounded-xl border-none bg-blue-500 px-8 font-medium shadow-sm hover:bg-blue-600"
                            >
                                Update Project
                            </Button>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
};

export default UpdateProject;
