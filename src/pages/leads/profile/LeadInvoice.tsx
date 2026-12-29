import { Button, Form, Input, InputNumber, DatePicker, Select, message, Card, Avatar, Badge } from "antd";
import { FaUser, FaFileInvoice, FaFileAlt, FaBuilding } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useAddInvoice from "../../../hooks/leads/AddInvoice";
import apiClient from "../../../utils/apiClient";
import Loader from "../../../components/reuse/Loader";
import useFetchCurrentLead from "../../../hooks/leads/GetLead";
import { toast } from "react-toastify";

const { Option } = Select;

const LeadInvoice = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [form] = Form.useForm();

    const [projects, setProjects] = useState<any[]>([]);
    const [loadingProjects, setLoadingProjects] = useState(true);
    const { data: fetchCurrentLeadData, isLoading: fetchLeadState } = useFetchCurrentLead(Number(id));

    const { mutate: addInvoice, isPending: isSubmitting } = useAddInvoice();

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await apiClient.get("/api/dashboard/projects", {
                    params: { client_ids: [id] },
                });
                const projectsArray = Array.isArray(response.data?.data?.data) ? response.data.data.data : [];
                setProjects(projectsArray);
            } catch (error) {
                toast.error("Failed to fetch projects.", { position: "top-center" });
            } finally {
                setLoadingProjects(false);
            }
        };
        fetchProjects();
    }, [id]);

    const handleSubmit = (values: any) => {
        const { due_date, price, vat } = values;

        const payload = {
            ...values,
            due_date: due_date.format("YYYY-MM-DD"),
            price: Number(price),
            vat: Number(vat),
            total: Number(price) + Number(vat),
        };

        addInvoice(payload, {
            onSuccess: () => {
                toast.success("Invoice added successfully.", { position: "top-center" });
                form.resetFields();
            },
            onError: () => {
                toast.error("Failed to add invoice.", { position: "top-center" });
            },
        });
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
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="border-b border-gray-200 bg-white">
                <div className="mx-auto px-6 py-4">
                    <nav className="mb-4 flex items-center space-x-2 text-sm text-gray-500">
                        <span>Leads</span>
                        <span>/</span>
                        <span>#{id}</span>
                        <span>/</span>
                        <span className="font-medium text-gray-900">{fetchCurrentLeadData?.name}</span>
                    </nav>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <Avatar
                                size={64}
                                src={fetchCurrentLeadData?.company_logo}
                                className="border"
                            />
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">{fetchCurrentLeadData?.name}</h1>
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
            </div>

            {/* Content */}
            <div className="mx-auto px-6 py-8">
                <div className="grid grid-cols-12 gap-8">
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

                    {/* Form */}
                    <div className="col-span-12 lg:col-span-9">
                        <Card
                            className="shadow-sm"
                            title={
                                <div className="flex items-center">
                                    <FaFileInvoice
                                        className="mr-2"
                                        style={{ color: "#13476D" }}
                                    />
                                    <span>Add Invoice</span>
                                </div>
                            }
                        >
                            <div className="relative">
                                {(isSubmitting || loadingProjects || fetchLeadState) && (
                                    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-white bg-opacity-90">
                                        <Loader />
                                    </div>
                                )}

                                <Form
                                    form={form}
                                    layout="vertical"
                                    onFinish={handleSubmit}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <Form.Item
                                            name="project_id"
                                            label="Project Name"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Project is required" }]}
                                        >
                                            <Select
                                                className="font-normal"
                                                placeholder="Select a project"
                                                size="large"
                                            >
                                                {projects.map((project) => (
                                                    <Option
                                                        key={project.id}
                                                        value={project.id}
                                                    >
                                                        {project.name}
                                                    </Option>
                                                ))}
                                            </Select>
                                        </Form.Item>

                                        <Form.Item
                                            name="name"
                                            label="Invoice Name"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Invoice name is required" }]}
                                        >
                                            <Input
                                                size="large"
                                                placeholder="Invoice name"
                                                className="rounded-lg font-normal"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="quantity"
                                            label="Quantity"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Quantity is required" }]}
                                        >
                                            <InputNumber
                                                min={1}
                                                size="large"
                                                className="w-full rounded-lg font-normal"
                                                placeholder="Add quantity"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="price"
                                            label="Price"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Price is required" }]}
                                        >
                                            <InputNumber
                                                min={0}
                                                size="large"
                                                className="w-full rounded-lg font-normal"
                                                placeholder="Add price"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="vat"
                                            label="VAT"
                                            className="font-medium"
                                            rules={[{ required: true, message: "VAT is required" }]}
                                        >
                                            <InputNumber
                                                min={0}
                                                size="large"
                                                className="w-full rounded-lg font-normal"
                                                placeholder="Add VAT"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="total"
                                            label="Total"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Total is required" }]}
                                        >
                                            <InputNumber
                                                min={0}
                                                size="large"
                                                className="w-full rounded-lg font-normal"
                                                placeholder="Add total"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="client_vat"
                                            label="Client VAT"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Client VAT is required" }]}
                                        >
                                            <Input
                                                size="large"
                                                className="rounded-lg font-normal"
                                                placeholder="Add client VAT"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="due_date"
                                            label="Due Date"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Due date is required" }]}
                                        >
                                            <DatePicker
                                                className="w-full rounded-lg font-normal"
                                                size="large"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="status"
                                            label="Status"
                                            className="font-medium"
                                            initialValue="pending"
                                        >
                                            <Select
                                                size="large"
                                                className="rounded-lg font-normal"
                                            >
                                                <Option value="pending">Pending</Option>
                                            </Select>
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
                                            disabled={isSubmitting}
                                            style={{
                                                backgroundColor: "#13476D",
                                                borderColor: "#13476D",
                                            }}
                                            className="rounded-lg px-6"
                                        >
                                            {isSubmitting ? "Submitting..." : "Add Invoice"}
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

export default LeadInvoice;
