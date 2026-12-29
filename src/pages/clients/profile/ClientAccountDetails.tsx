import { Button, Form, Input, Select, message, Card, Avatar, Badge } from "antd";
import { FaUser, FaFileInvoice, FaFileAlt, FaBuilding } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import useUpdateClient from "../../../hooks/clients/UpdateClient";
import Loader from "../../../components/reuse/Loader";
import useFetchCurrentClient from "../../../hooks/clients/GetClient";
import useEmployeeSysPermissions from "../../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";
import { toast } from "react-toastify";
import useFetchCountries from "../../../hooks/counties/AllCountries";

const { Option } = Select;

const ClientAccountDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [form] = Form.useForm();

    const { data: fetchCurrentClientData, isLoading: ClientLoadState } = useFetchCurrentClient(Number(id));
    const { mutate: updateClientMutate, isPending: mutateLeadPendingState, isSuccess: updateLeadSucessState } = useUpdateClient();
    const { data: countriesData } = useFetchCountries();

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canViewProjects: EmployeePermissions("view_project"),
    };

    useEffect(() => {
        if (fetchCurrentClientData) {
            form.setFieldsValue({
                name: fetchCurrentClientData.name || "",
                email: fetchCurrentClientData.email || "",
                gender: fetchCurrentClientData.gender || "",
                phone: fetchCurrentClientData.phone || "",
                country: fetchCurrentClientData.country || "",
            });
        }
    }, [fetchCurrentClientData, form]);

    const getUpdatedFields = (values: any) => {
        if (!fetchCurrentClientData) return {};
        const updatedFields: Record<string, any> = {};

        (Object.keys(values) as Array<keyof typeof fetchCurrentClientData>).forEach((key) => {
            if (values[key] !== fetchCurrentClientData[key]) {
                updatedFields[key] = values[key];
            }
        });

        return updatedFields;
    };

    const handleUpdate = (values: any) => {
        const updatedData = getUpdatedFields(values);

        if (Object.keys(updatedData).length === 0) {
            toast.info("No changes found", { position: "top-center" });
            return;
        }

        updateClientMutate({
            id: Number(id),
            ...updatedData,
        });
    };

    const handleChangeToClient = () => {
        updateClientMutate({ id: Number(id), type: "client" });
        if (updateLeadSucessState) {
            navigate(`/client`);
        }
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
            {/* Header */}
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

                        <div className="flex gap-3">
                            <Button
                                disabled={!fetchCurrentClientData?.have_project}
                                className="border-none text-white"
                                style={{ backgroundColor: "#13476D" }}
                                onClick={handleChangeToClient}
                            >
                                Change to Client
                            </Button>
                            <Button danger>Delete</Button>
                        </div>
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
                                {navigationItems
                                    .filter((item) =>
                                        item.key === "invoice-details" || item.key === "quote-details" ? EsysPermissions.canViewProjects : true,
                                    )
                                    .map((item) => (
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
                            title="Account Details"
                        >
                            <div className="relative">
                                {(ClientLoadState || mutateLeadPendingState) && (
                                    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-white bg-opacity-90">
                                        <Loader />
                                    </div>
                                )}

                                <Form
                                    form={form}
                                    layout="vertical"
                                    onFinish={handleUpdate}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <Form.Item
                                            name="name"
                                            label="Client Name"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Name is required" }]}
                                        >
                                            <Input
                                                placeholder="Enter Client Name"
                                                size="large"
                                                className="rounded-lg font-normal"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="email"
                                            label="Email Address"
                                            className="font-medium"
                                            rules={[
                                                { required: true, message: "Email is required" },
                                                { type: "email", message: "Enter a valid email" },
                                            ]}
                                        >
                                            <Input
                                                placeholder="Enter Email Address"
                                                size="large"
                                                className="rounded-lg font-normal"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="gender"
                                            label="Gender"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Gender is required" }]}
                                        >
                                            <Select
                                                placeholder="Select Gender"
                                                size="large"
                                                className="rounded-lg font-normal"
                                            >
                                                <Option value="male">Male</Option>
                                                <Option value="female">Female</Option>
                                            </Select>
                                        </Form.Item>

                                        <Form.Item
                                            name="phone"
                                            label="Phone Number"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Phone number is required" }]}
                                        >
                                            <Input
                                                placeholder="Enter Phone Number"
                                                size="large"
                                                className="rounded-lg font-normal"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="country"
                                            label="Country"
                                            className="font-medium md:col-span-2"
                                            rules={[{ required: true, message: "Country is required" }]}
                                        >
                                            <Select
                                                placeholder="Select Country"
                                                size="large"
                                                className="rounded-lg font-normal"
                                            >
                                                {countriesData?.map((country) => (
                                                    <Option
                                                        key={country.id}
                                                        value={country.code}
                                                    >
                                                        {country.name.en}
                                                    </Option>
                                                ))}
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
                                            size="large"
                                            disabled={ClientLoadState || mutateLeadPendingState}
                                            style={{ backgroundColor: "#13476D", borderColor: "#13476D" }}
                                            className="rounded-lg px-6 text-white"
                                        >
                                            {ClientLoadState ? "Updating..." : "Update"}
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

export default ClientAccountDetails;
