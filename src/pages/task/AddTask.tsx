import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Button, Upload, Select, DatePicker, message } from "antd";
import { UploadOutlined, CalendarOutlined, TeamOutlined, FileTextOutlined, ProjectOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import useAddTask from "../../hooks/tasks/AddTask";
import useFetchProjects from "../../hooks/projects/AllProject";
import Loader from "../../components/reuse/Loader";
import { toast } from "react-toastify";

const { TextArea } = Input;
const { Option } = Select;

const normFile = (e: any) => {
    if (Array.isArray(e)) {
        return e;
    }
    return e && e.fileList;
};

const AddTask = () => {
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const { mutate: createTask, isPending, isError, error } = useAddTask();
    const { data: projectData } = useFetchProjects();

    const [employees, setEmployees] = useState<{ value: number; label: string }[]>([]);

    // Update available employees whenever the project changes
    const handleProjectChange = (_: number, option: any) => {
        form.setFieldsValue({ project: option });
        const projectEmployees =
            option?.employees?.map((emp: any) => ({
                value: emp.id,
                label: emp.name,
            })) || [];
        setEmployees(projectEmployees);
        // Reset members when project changes so that stale selections are cleared
        form.setFieldsValue({ members: [] });
    };

    const onFinish = async (values: any) => {
        const { name, project, startDate, deadline, members, details, notes, files } = values;

        createTask(
            {
                name,
                project_id: project.value,
                start_date: dayjs(startDate).format("YYYY-MM-DD"),
                deadline: dayjs(deadline).format("YYYY-MM-DD"),
                employees: members,
                details,
                notes,
                files: files.map((f: any) => f.originFileObj),
            },
            {
                onSuccess: () => {
                    toast.success("Task created successfully", { position: "top-center" });
                    navigate("/task");
                },
                onError: (err: any) => {
                    toast.error(err.response?.data?.message, { position: "top-center" });
                },
            },
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
            <div className="mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <div className="mb-6 flex items-center justify-between">
                        <h1 className="text-3xl font-bold text-gray-900">Create New Task</h1>
                    </div>
                </div>

                {/* Form Card */}
                <div className="relative rounded-2xl border border-gray-100 bg-white p-8 shadow-xl">
                    {isPending && (
                        <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100/80 bg-opacity-50">
                            <Loader />
                        </div>
                    )}
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                        autoComplete="off"
                    >
                        {/* Grid */}
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                            {/* Task Name */}
                            <Form.Item
                                name="name"
                                label={
                                    <span className="flex items-center text-sm font-semibold text-gray-700">
                                        <FileTextOutlined className="mr-2 text-blue-600" /> Task Name
                                    </span>
                                }
                                rules={[{ required: true, message: "Please enter task name" }]}
                            >
                                <Input
                                    placeholder="Enter task name"
                                    size="large"
                                    className="h-12 rounded-lg border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                                />
                            </Form.Item>

                            {/* Project */}
                            <Form.Item
                                name="project"
                                label={
                                    <span className="flex items-center text-sm font-semibold text-gray-700">
                                        <ProjectOutlined className="mr-2 text-blue-600" /> Project
                                    </span>
                                }
                                rules={[{ required: true, message: "Please select a project" }]}
                            >
                                <Select
                                    placeholder="Select project"
                                    size="large"
                                    className="w-full"
                                    onChange={handleProjectChange}
                                    labelInValue
                                >
                                    {projectData?.data.map((proj) => (
                                        <Option
                                            key={proj.id}
                                            value={proj.id}
                                            employees={proj.employees}
                                        >
                                            {proj.name}
                                        </Option>
                                    ))}
                                </Select>
                            </Form.Item>

                            {/* Start Date */}
                            <Form.Item
                                name="startDate"
                                label={
                                    <span className="flex items-center text-sm font-semibold text-gray-700">
                                        <CalendarOutlined className="mr-2 text-green-600" /> Start Date
                                    </span>
                                }
                                rules={[{ required: true, message: "Please select start date" }]}
                            >
                                <DatePicker
                                    size="large"
                                    className="h-12 w-full rounded-lg border-gray-200"
                                    style={{ width: "100%" }}
                                />
                            </Form.Item>

                            {/* Deadline */}
                            <Form.Item
                                name="deadline"
                                label={
                                    <span className="flex items-center text-sm font-semibold text-gray-700">
                                        <CalendarOutlined className="mr-2 text-red-600" /> Deadline
                                    </span>
                                }
                                rules={[{ required: true, message: "Please select deadline" }]}
                            >
                                <DatePicker
                                    size="large"
                                    className="h-12 w-full rounded-lg border-gray-200"
                                    style={{ width: "100%" }}
                                />
                            </Form.Item>
                        </div>

                        {/* Full Width Sections */}
                        <div className="mt-8 space-y-8">
                            {/* Members */}
                            <Form.Item
                                name="members"
                                label={
                                    <span className="flex items-center text-sm font-semibold text-gray-700">
                                        <TeamOutlined className="mr-2 text-purple-600" /> Project Members
                                    </span>
                                }
                                rules={[{ required: true, message: "Please select team members" }]}
                            >
                                <Select
                                    mode="multiple"
                                    placeholder="Select team members"
                                    size="large"
                                    className="w-full"
                                    optionFilterProp="label"
                                >
                                    {employees.map((emp) => (
                                        <Option
                                            key={emp.value}
                                            value={emp.value}
                                            label={emp.label}
                                        >
                                            {emp.label}
                                        </Option>
                                    ))}
                                </Select>
                            </Form.Item>

                            {/* Upload */}
                            <Form.Item
                                name="files"
                                label={
                                    <span className="flex items-center text-sm font-semibold text-gray-700">
                                        <UploadOutlined className="mr-2 text-orange-600" /> Upload Files
                                    </span>
                                }
                                rules={[{ required: true, message: "Please upload at least one file" }]}
                                valuePropName="fileList"
                                getValueFromEvent={normFile}
                            >
                                <Upload
                                    beforeUpload={() => false}
                                    multiple
                                    listType="text"
                                    className="w-full"
                                >
                                    <div className="text-center">
                                        <UploadOutlined className="mb-2 text-2xl text-gray-400" />
                                        <Button
                                            icon={<UploadOutlined />}
                                            size="large"
                                            className="font-medium"
                                        >
                                            Click to Upload Files
                                        </Button>
                                        <p className="mt-2 text-sm text-gray-500">Drag and drop files here or click to browse</p>
                                    </div>
                                </Upload>
                            </Form.Item>

                            {/* Details & Notes */}
                            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                                {/* Details */}
                                <Form.Item
                                    name="details"
                                    label={
                                        <span className="flex items-center text-sm font-semibold text-gray-700">
                                            <FileTextOutlined className="mr-2 text-blue-600" /> Task Details
                                        </span>
                                    }
                                >
                                    <TextArea
                                        rows={5}
                                        placeholder="Describe the task requirements, goals, and specifications..."
                                        className="rounded-lg border-gray-200 focus:border-blue-500"
                                    />
                                </Form.Item>

                                {/* Notes */}
                                <Form.Item
                                    name="notes"
                                    label={
                                        <span className="flex items-center text-sm font-semibold text-gray-700">
                                            <FileTextOutlined className="mr-2 text-gray-600" /> Additional Notes
                                        </span>
                                    }
                                >
                                    <TextArea
                                        rows={5}
                                        placeholder="Add any additional notes or comments..."
                                        className="rounded-lg border-gray-200 focus:border-blue-500"
                                    />
                                </Form.Item>
                            </div>
                        </div>

                        {isError && <div className="w-full rounded-lg bg-red-200 p-3 text-center text-red-900">{error.response?.data.message}</div>}
                        {/* Actions */}
                        <div className="mt-10 flex justify-end gap-4 border-t border-gray-200 pt-6">
                            <Button onClick={() => navigate(-1)}>Cancel</Button>
                            <Button
                                type="primary"
                                htmlType="submit"
                                className="bg-[#13476D] hover:!bg-[#0f3857]"
                            >
                                Create Task
                            </Button>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
};

export default AddTask;
