import { useState } from "react";
import { Form, Input, Button, DatePicker, Upload, Card, Select, Spin, Row, Col } from "antd";
import { UploadOutlined, ProjectOutlined, UserOutlined, CalendarOutlined, FileTextOutlined, TeamOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDebounce } from "use-debounce";

import useAddProject from "../../hooks/projects/AddProject";
import useFetchClients from "../../hooks/clients/AllClients";
import useGetEmployee from "../../hooks/employees/useGetEmployee";
import useFetchDepartments from "../../hooks/departments/AllDepartment";
import Loader from "../../components/reuse/Loader";

const { Option } = Select;
const { TextArea } = Input;

const AddProject = () => {
    const [form] = Form.useForm();
    const navigate = useNavigate();

    const [employeeSearchText, setEmployeeSearchText] = useState("");
    const [employeePage, setEmployeePage] = useState(1);
    const [searchText, setSearchText] = useState("");
    const [clientPage, setClientPage] = useState(1);
    const [selectedDepartments, setSelectedDepartments] = useState<number[]>([]);

    const [debouncedClientSearch] = useDebounce(searchText, 500);
    const [debouncedEmployeeSearch] = useDebounce(employeeSearchText, 500);

    const { mutate: addProject, isPending, isError, error } = useAddProject();
    const { data: clientsData, isLoading: loadingClients } = useFetchClients(clientPage, debouncedClientSearch);
    const { data: employeesData, isLoading: loadingEmployees } = useGetEmployee(debouncedEmployeeSearch, employeePage);
    const { data: departmentsData, isLoading: loadingDepartments } = useFetchDepartments();

    const handleSubmit = (values: any) => {
        const files = values.files?.length ? values.files.map((f: any) => f.originFileObj) : undefined;

        const payload = {
            name: values.name,
            client_id: values.client_id,
            start_date: values.start_date.format("YYYY-MM-DD"),
            deadline: values.deadline.format("YYYY-MM-DD"),
            employees: values.employees,
            departments: selectedDepartments,
            notes: values.notes,
            details: values.details,
            files,
        };

        addProject(payload, {
            onSuccess: () => {
                toast.success("Project added successfully", { position: "top-center" });
                form.resetFields();
                setSelectedDepartments([]);
                navigate("/projects");
            },
            onError: () => {
                toast.error("Failed to add project", { position: "top-center" });
            },
        });
    };

    return (
        <div className="min-h-screen p-6">
            <div className="mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="mb-2 text-3xl font-bold text-gray-800">Create New Project</h1>
                    <p className="text-gray-600">Fill in the details below to add a new project to your workspace</p>
                </div>

                <Card
                    className="relative overflow-hidden rounded-2xl border-0 shadow-2xl"
                    bodyStyle={{ padding: 0 }}
                >
                    {isPending && (
                        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/90 backdrop-blur-sm">
                            <Loader />
                        </div>
                    )}

                    <div className="bg-white p-8">
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={handleSubmit}
                            className="space-y-6"
                        >
                            {/* Project Info */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <ProjectOutlined className="text-blue-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Project Information</h3>
                                </div>

                                <Row gutter={24}>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label="Project Name"
                                            name="name"
                                            rules={[{ required: true, message: "Please enter project name" }]}
                                        >
                                            <Input
                                                placeholder="Enter project name"
                                                size="large"
                                                className="rounded-lg"
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label="Client *"
                                            name="client_id"
                                            rules={[{ required: true, message: "Please select a client" }]}
                                        >
                                            <Select
                                                showSearch
                                                placeholder="Select a client"
                                                loading={loadingClients}
                                                size="large"
                                                filterOption={false}
                                                className="rounded-lg"
                                                onSearch={(value) => {
                                                    setSearchText(value);
                                                }}
                                                notFoundContent={loadingClients ? <Spin size="small" /> : "No clients found"}
                                            >
                                                {(clientsData?.data || []).map((client) => (
                                                    <Option
                                                        key={client.id}
                                                        value={client.id}
                                                    >
                                                        {client.name}
                                                    </Option>
                                                ))}
                                            </Select>
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </div>

                            {/* Team Assignment */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <TeamOutlined className="text-green-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Team Assignment</h3>
                                </div>

                                <Row gutter={24}>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label="Employees *"
                                            name="employees"
                                            rules={[{ required: true, message: "Please select employees" }]}
                                        >
                                            <Select
                                                mode="multiple"
                                                showSearch
                                                placeholder="Select employees"
                                                loading={loadingEmployees}
                                                filterOption={false}
                                                onSearch={(value) => setEmployeeSearchText(value)}
                                                size="large"
                                                className="rounded-lg"
                                                notFoundContent={loadingEmployees ? <Spin size="small" /> : "No employees found"}
                                            >
                                                {(employeesData?.data || []).map((emp) => (
                                                    <Option
                                                        key={emp.id}
                                                        value={emp.id}
                                                    >
                                                        {emp.name}
                                                    </Option>
                                                ))}
                                            </Select>
                                        </Form.Item>
                                    </Col>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label="Departments *"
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
                                                className="rounded-lg"
                                                value={selectedDepartments}
                                                onChange={(values: number[]) => setSelectedDepartments(values)}
                                                notFoundContent={loadingDepartments ? <Spin size="small" /> : "No departments found"}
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
                                    </Col>
                                </Row>
                            </div>

                            {/* Timeline */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <CalendarOutlined className="text-orange-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Project Timeline</h3>
                                </div>

                                <Row gutter={24}>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label="Start Date"
                                            name="start_date"
                                            rules={[{ required: true, message: "Please select start date" }]}
                                        >
                                            <DatePicker
                                                format="YYYY-MM-DD"
                                                size="large"
                                                className="w-full rounded-lg"
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label="Deadline"
                                            name="deadline"
                                            rules={[{ required: true, message: "Please select deadline" }]}
                                        >
                                            <DatePicker
                                                format="YYYY-MM-DD"
                                                size="large"
                                                className="w-full rounded-lg"
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </div>

                            {/* Details */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <FileTextOutlined className="text-purple-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Project Details</h3>
                                </div>

                                <Row gutter={24}>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label="Notes"
                                            name="notes"
                                        >
                                            <TextArea
                                                rows={4}
                                                placeholder="Any additional notes..."
                                                className="rounded-lg"
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label="Details"
                                            name="details"
                                        >
                                            <TextArea
                                                rows={4}
                                                placeholder="Project details..."
                                                className="rounded-lg"
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </div>

                            {/* File Upload */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <UploadOutlined className="text-cyan-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">File Attachments</h3>
                                </div>

                                <Form.Item
                                    label="Upload Files"
                                    name="files"
                                    valuePropName="fileList"
                                    getValueFromEvent={(e) => e.fileList}
                                >
                                    <Upload
                                        multiple
                                        beforeUpload={() => false}
                                        className="w-full"
                                    >
                                        <Button
                                            icon={<UploadOutlined />}
                                            size="large"
                                            className="w-full rounded-lg border-2 border-dashed hover:border-cyan-400 hover:bg-cyan-100"
                                        >
                                            Click or drag files to upload PDF(s)
                                        </Button>
                                    </Upload>
                                </Form.Item>
                            </div>

                            {/* Submit */}
                            <div className="pt-6">
                                <Form.Item className="mb-0">
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        size="large"
                                        className="h-12 w-full transform rounded-xl border-0 bg-[#0F3C5B] font-semibold text-white shadow-lg transition-all duration-200"
                                    >
                                        Create Project
                                    </Button>
                                </Form.Item>
                            </div>
                        </Form>

                        {isError && (
                            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                                <div className="font-medium text-red-800">{error?.response?.data.message}</div>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default AddProject;
