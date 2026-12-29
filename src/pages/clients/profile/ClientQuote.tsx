import { Button, Form, Input, Select, Upload, message, Card, Avatar, Badge } from "antd";
import { FaUser, FaFileInvoice, FaFileAlt, FaBuilding } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useAddQuote from "../../../hooks/leads/AddQuote";
import apiClient from "../../../utils/apiClient";
import Loader from "../../../components/reuse/Loader";
import { PiCameraPlusBold } from "react-icons/pi";
import useFetchCurrentClient from "../../../hooks/clients/GetClient";
import { toast } from "react-toastify";

const ClientQuote = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [form] = Form.useForm();

    const [projects, setProjects] = useState<{ id: number; name: string }[]>([]);
    const [loading, setLoading] = useState(false);

    const { data: fetchCurrentClientData, isLoading: fetchLeadState } = useFetchCurrentClient(Number(id));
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
            path: `/client/profile/account-details/${id}`,
        },
        {
            key: "company-details",
            icon: <FaBuilding />,
            label: "Company Details",
            path: `/client/profile/company-details/${id}`,
        },
        {
            key: "invoice-details",
            icon: <FaFileInvoice />,
            label: "Add Invoice",
            path: `/client/profile/invoice-details/${id}`,
        },
        {
            key: "quote-details",
            icon: <FaFileAlt />,
            label: "Add Quote",
            path: `/client/profile/quote-details/${id}`,
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="border-b border-gray-200 bg-white">
                <div className="mx-auto px-6 py-4">
                    <nav className="mb-4 flex items-center space-x-2 text-sm text-gray-500">
                        <span>Client</span>
                        <span>/</span>
                        <span>#{id}</span>
                        <span>/</span>
                        <span className="font-medium text-gray-900">{fetchCurrentClientData?.name}</span>
                    </nav>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <Avatar
                                size={64}
                                src={fetchCurrentClientData?.company_logo}
                                className="border"
                            />
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">{fetchCurrentClientData?.name}</h1>
                                <p className="text-sm text-gray-600">{fetchCurrentClientData?.email}</p>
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
            </div>

            <div className="mx-auto px-6 py-8">
                <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-12 lg:col-span-3">
                        <Card className="shadow-sm">
                            <div className="space-y-2">
                                {navigationItems.map((item) => (
                                    <button
                                        key={item.key}
                                        onClick={() => navigate(item.path)}
                                        className={`flex w-full items-center rounded-lg px-4 py-3 text-left transition-all duration-200 ${
                                            window.location.pathname.includes(item.key)
                                                ? "border-l-4 bg-[#f0f6ff] text-[#13476D]"
                                                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                                        }`}
                                        style={window.location.pathname.includes(item.key) ? { borderLeftColor: "#13476D" } : {}}
                                    >
                                        <span className="mr-3 text-lg">{item.icon}</span>
                                        <span className="font-medium">{item.label}</span>
                                    </button>
                                ))}
                            </div>
                        </Card>
                    </div>

                    <div className="col-span-12 lg:col-span-9">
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
                            <div className="relative">
                                {(loading || isPending || fetchLeadState) && (
                                    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-white bg-opacity-90">
                                        <Loader />
                                    </div>
                                )}

                                <Form
                                    form={form}
                                    layout="vertical"
                                    onFinish={handleAddQuote}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <Form.Item
                                            name="name"
                                            label="Quote Name"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Quote name is required" }]}
                                        >
                                            <Input
                                                placeholder="Enter quote name"
                                                className="rounded-lg font-normal"
                                                size="large"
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
                                                className="font-normal"
                                                size="large"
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
                                            label="Add Quote File"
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
                                                <span className="btn btn-outline w-full justify-start border-gray-300 bg-white font-normal">
                                                    <PiCameraPlusBold className="text-xl" /> Upload File
                                                </span>
                                            </Upload>
                                        </Form.Item>
                                    </div>

                                    <div className="flex justify-end space-x-3">
                                        <Button
                                            size="large"
                                            onClick={() => navigate(-1)}
                                            className="rounded-lg border-gray-300 px-6 text-gray-700 hover:border-gray-400"
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            htmlType="submit"
                                            type="primary"
                                            size="large"
                                            disabled={isPending}
                                            style={{ backgroundColor: "#13476D", borderColor: "#13476D" }}
                                            className="rounded-lg px-6"
                                        >
                                            {isPending ? "Submitting..." : "Add Quote"}
                                        </Button>
                                    </div>
                                </Form>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientQuote;
