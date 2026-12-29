import { Button, Form, Input, Select, Upload, message, Card, Avatar, Badge } from "antd";
import { FaUser, FaFileInvoice, FaFileAlt, FaBuilding } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useAddQuote from "../../../hooks/leads/AddQuote";
import apiClient from "../../../utils/apiClient";
import Loader from "../../../components/reuse/Loader";
import { PiCameraPlusBold } from "react-icons/pi";
import useFetchCurrentLead from "../../../hooks/leads/GetLead";
import { toast } from "react-toastify";

const LeadQuote = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [form] = Form.useForm();

    const [projects, setProjects] = useState<{ id: number; name: string }[]>([]);
    const [loading, setLoading] = useState(false);

    const { data: fetchCurrentLeadData, isLoading: fetchLeadState } = useFetchCurrentLead(Number(id));
    const { mutate: addQuote, isPending } = useAddQuote();

    useEffect(() => {
        const fetchProjects = async () => {
            setLoading(true);
            try {
                const response = await apiClient.get("/api/dashboard/projects", {
                    params: { client_ids: [id] },
                });
                const projectsData = response.data?.data?.data;
                if (Array.isArray(projectsData)) {
                    setProjects(projectsData);
                } else {
                    toast.error("Unexpected projects data format", { position: "top-center" });
                }
            } catch (error) {
                toast.error("Failed to load projects", { position: "top-center" });
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const handleAddQuote = (values: any) => {
        const fileObj = values.file?.[0]?.originFileObj;

        if (!fileObj) {
            toast.error("Please upload a file.", { position: "top-center" });
            return;
        }

        addQuote(
            {
                name: values.name,
                project_id: values.project_id,
                file: fileObj,
            },
            {
                onSuccess: () => {
                    toast.success("Quote uploaded successfully", { position: "top-center" });
                    form.resetFields();
                },
                onError: () => {
                    toast.error("Failed to upload quote.", { position: "top-center" });
                },
            },
        );
    };

    const navigationItems = [
        {
            key: "account-details",
            icon: <FaUser />,
            label: "Account Details",
            path: `/leads/profile/account-details/${id}`,
        },
        {
            key: "company-details",
            icon: <FaBuilding />,
            label: "Company Details",
            path: `/leads/profile/company-details/${id}`,
        },
        {
            key: "invoice-details",
            icon: <FaFileInvoice />,
            label: "Add Invoice",
            path: `/leads/profile/invoice-details/${id}`,
        },
        {
            key: "quote-details",
            icon: <FaFileAlt />,
            label: "Add Quote",
            path: `/leads/profile/quote-details/${id}`,
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-6">
            {/* Header */}
            <div className="mb-6 border-b border-gray-200 bg-white pb-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Avatar
                            size={64}
                            src={fetchCurrentLeadData?.company_logo}
                            className="border"
                        />
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">{fetchCurrentLeadData?.name}</h2>
                            <p className="text-sm text-gray-600">{fetchCurrentLeadData?.email}</p>
                            <Badge
                                status="success"
                                text="Completed"
                                className="mt-1"
                            />
                        </div>
                    </div>
                    <Button
                        danger
                        className="hover:bg-red-50"
                    >
                        Delete
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* Sidebar */}
                <div className="col-span-12 lg:col-span-3">
                    <Card className="shadow-sm">
                        <div className="space-y-2">
                            {navigationItems.map((item) => (
                                <button
                                    key={item.key}
                                    onClick={() => navigate(item.path)}
                                    className={`flex w-full items-center rounded-lg px-4 py-3 text-left transition-all duration-200 ${
                                        window.location.pathname.includes(item.key)
                                            ? "border-l-4 border-[#13476D] bg-[#f0f6ff] text-[#13476D]"
                                            : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                                    }`}
                                >
                                    <span className="mr-3 text-lg">{item.icon}</span>
                                    <span className="font-medium">{item.label}</span>
                                </button>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Form */}
                <div className="relative col-span-12 lg:col-span-9">
                    <Card
                        className="shadow-sm"
                        title={
                            <div className="flex items-center">
                                <FaFileAlt
                                    className="mr-2"
                                    style={{ color: "#13476D" }}
                                />
                                <span>Add Quote</span>
                            </div>
                        }
                    >
                        {(loading || isPending || fetchLeadState) && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center bg-white bg-opacity-80">
                                <Loader />
                            </div>
                        )}

                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={handleAddQuote}
                            className="grid grid-cols-1 gap-6 md:grid-cols-2"
                        >
                            <Form.Item
                                name="name"
                                label="Quote Name"
                                className="font-medium"
                                rules={[{ required: true, message: "Quote name is required" }]}
                            >
                                <Input
                                    placeholder="Enter quote name"
                                    size="large"
                                    className="rounded-lg border-gray-300 font-normal"
                                />
                            </Form.Item>

                            <Form.Item
                                name="project_id"
                                label="Select Project"
                                className="font-medium"
                                rules={[{ required: true, message: "Project is required" }]}
                            >
                                <Select
                                    placeholder="Select a project"
                                    size="large"
                                    className="rounded-lg font-normal"
                                >
                                    {projects.map((project) => (
                                        <Select.Option
                                            key={project.id}
                                            value={project.id}
                                        >
                                            {project.name}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>

                            <Form.Item
                                name="file"
                                label="Quote File"
                                valuePropName="fileList"
                                getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
                                rules={[{ required: true, message: "File is required" }]}
                                className="font-medium md:col-span-2"
                            >
                                <Upload
                                    accept="application/pdf"
                                    beforeUpload={(file) => {
                                        const isPdf = file.type === "application/pdf";
                                        if (!isPdf) {
                                            toast.error("You can only upload PDF files!", { position: "top-center" });
                                        }
                                        return isPdf ? false : Upload.LIST_IGNORE;
                                    }}
                                >
                                    <div className="w-full cursor-pointer rounded-lg border-2 border-dashed border-gray-300 p-4 transition-colors duration-200 hover:border-gray-400">
                                        <div className="flex flex-col items-center justify-center space-y-2">
                                            <PiCameraPlusBold
                                                className="text-3xl"
                                                style={{ color: "#13476D" }}
                                            />
                                            <p className="text-sm text-gray-600">Upload PDF Quote</p>
                                            <p className="text-xs text-gray-500">Only PDF up to 10MB</p>
                                        </div>
                                    </div>
                                </Upload>
                            </Form.Item>

                            <div className="flex justify-end space-x-3 md:col-span-2">
                                <Button
                                    onClick={() => navigate(-1)}
                                    size="large"
                                    className="rounded-lg border-gray-300 text-gray-700 hover:border-gray-400"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    size="large"
                                    style={{
                                        backgroundColor: "#13476D",
                                        borderColor: "#13476D",
                                    }}
                                >
                                    Add Quote
                                </Button>
                            </div>
                        </Form>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default LeadQuote;
