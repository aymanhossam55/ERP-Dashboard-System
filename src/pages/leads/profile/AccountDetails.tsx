import { Button, Form, Input, Select, message, Card, Avatar, Badge, Divider } from "antd";
import { FaUser, FaFileInvoice, FaFileAlt, FaBuilding, FaEdit, FaTrash, FaArrowRight } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import useFetchCurrentLead from "../../../hooks/leads/GetLead";
import useUpdateLead from "../../../hooks/leads/UpdateLeads";
import Loader from "../../../components/reuse/Loader";
import useEmployeeSysPermissions from "../../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";
import { toast } from "react-toastify";
import useFetchCountries from "../../../hooks/counties/AllCountries";

const { Option } = Select;

const AccountDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [form] = Form.useForm();
    const { data: fetchCurrentLeadData, isLoading: fetchLeadState } = useFetchCurrentLead(Number(id));
    const { mutate: updateLeadMutate, isPending: mutateLeadPendingState, isSuccess: updateLeadSucessState } = useUpdateLead();
    const { data: countriesData } = useFetchCountries();

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canView: EmployeePermissions("view_project"),
        canEdit: EmployeePermissions("edit_project"),
        canDelete: EmployeePermissions("delete_project"),
        canCreate: EmployeePermissions("create_project"),
    };

    useEffect(() => {
        if (fetchCurrentLeadData) {
            form.setFieldsValue({
                name: fetchCurrentLeadData.name || "",
                email: fetchCurrentLeadData.email || "",
                gender: fetchCurrentLeadData.gender || "",
                phone: fetchCurrentLeadData.phone || "",
                country: fetchCurrentLeadData.country || "",
            });
        }
    }, [fetchCurrentLeadData, form]);

    const getUpdatedFields = (values: any) => {
        if (!fetchCurrentLeadData) return {};
        const updatedFields: Record<string, any> = {};

        (Object.keys(values) as Array<keyof typeof fetchCurrentLeadData>).forEach((key) => {
            if (values[key] !== fetchCurrentLeadData[key]) {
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

        updateLeadMutate({
            id: Number(id),
            ...updatedData,
        });
    };

    const handleChangeToClient = () => {
        updateLeadMutate({ id: Number(id), type: "client" });
        if (updateLeadSucessState) {
            navigate(`/leads`);
        }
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
        ...(EsysPermissions.canCreate && EsysPermissions.canView && EsysPermissions.canEdit && EsysPermissions.canDelete
            ? [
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
              ]
            : []),
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header Section */}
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
                                className="border-2 border-gray-200"
                            />
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">{fetchCurrentLeadData?.name}</h1>
                                <p className="text-gray-600">{fetchCurrentLeadData?.email}</p>
                                <Badge
                                    status="success"
                                    text="Completed"
                                    className="mt-1"
                                />
                            </div>
                        </div>

                        <div className="flex items-center space-x-3">
                            <Button
                                type="primary"
                                disabled={!fetchCurrentLeadData?.have_project}
                                title={!fetchCurrentLeadData?.have_project ? "This lead must have at least one project" : ""}
                                icon={<FaArrowRight />}
                                onClick={handleChangeToClient}
                                className="rounded-lg border-blue-600 bg-blue-600 hover:border-blue-700 hover:bg-blue-700"
                            >
                                Change to Client
                            </Button>
                            <Button
                                danger
                                icon={<FaTrash />}
                                className="hover:bg-red-50"
                            >
                                Delete
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="mx-auto px-6 py-8">
                <div className="grid grid-cols-12 gap-8">
                    {/* Sidebar Navigation */}
                    <div className="col-span-12 lg:col-span-3">
                        <Card className="shadow-sm">
                            <div className="space-y-2">
                                {navigationItems.map((item) => (
                                    <button
                                        key={item.key}
                                        onClick={() => navigate(item.path)}
                                        className={`flex w-full items-center rounded-lg px-4 py-3 text-left transition-all duration-200 ${
                                            window.location.pathname.includes(item.key)
                                                ? "border-l-4 border-blue-600 bg-blue-50 text-blue-700"
                                                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                                        }`}
                                        style={
                                            window.location.pathname.includes(item.key)
                                                ? {
                                                      backgroundColor: "#f0f6ff",
                                                      color: "#13476D",
                                                      borderLeftColor: "#13476D",
                                                  }
                                                : {}
                                        }
                                    >
                                        <span className="mr-3 text-lg">{item.icon}</span>
                                        <span className="font-medium">{item.label}</span>
                                    </button>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Form Section */}
                    <div className="col-span-12 lg:col-span-9">
                        <Card
                            className="shadow-sm"
                            title={
                                <div className="flex items-center">
                                    <FaEdit className="mr-2 text-[#13476D]" />
                                    <span>Account Details</span>
                                </div>
                            }
                        >
                            <div className="relative">
                                {(fetchLeadState || mutateLeadPendingState) && (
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
                                            label={<span className="font-medium text-gray-700">Lead Name</span>}
                                            rules={[{ required: true, message: "Name is required" }]}
                                        >
                                            <Input
                                                placeholder="Enter Client Name"
                                                size="large"
                                                className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="email"
                                            label={<span className="font-medium text-gray-700">Email Address</span>}
                                            rules={[
                                                { required: true, message: "Email is required" },
                                                { type: "email", message: "Enter a valid email" },
                                            ]}
                                        >
                                            <Input
                                                placeholder="Enter Email Address"
                                                size="large"
                                                className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="gender"
                                            label={<span className="font-medium text-gray-700">Gender</span>}
                                            rules={[{ required: true, message: "Gender is required" }]}
                                        >
                                            <Select
                                                placeholder="Select Gender"
                                                size="large"
                                                className="rounded-lg"
                                            >
                                                <Option value="male">Male</Option>
                                                <Option value="female">Female</Option>
                                            </Select>
                                        </Form.Item>

                                        <Form.Item
                                            name="phone"
                                            label={<span className="font-medium text-gray-700">Phone Number</span>}
                                            rules={[{ required: true, message: "Phone number is required" }]}
                                        >
                                            <Input
                                                placeholder="Enter Phone Number"
                                                size="large"
                                                className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                            />
                                        </Form.Item>
                                    </div>

                                    <Form.Item
                                        name="country"
                                        label={<span className="font-medium text-gray-700">Country</span>}
                                        rules={[{ required: true, message: "Country is required" }]}
                                    >
                                        <Select placeholder="Select Country">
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

                                    <Divider />

                                    <div className="flex justify-end space-x-3">
                                        <Button
                                            size="large"
                                            onClick={() => navigate(-1)}
                                            className="rounded-lg border-gray-300 px-6 text-gray-700 hover:border-gray-400"
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            type="primary"
                                            htmlType="submit"
                                            size="large"
                                            disabled={fetchLeadState || mutateLeadPendingState}
                                            className="rounded-lg px-6"
                                            style={{
                                                backgroundColor: "#13476D",
                                                borderColor: "#13476D",
                                            }}
                                        >
                                            {mutateLeadPendingState ? "Updating..." : "Update Account"}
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

export default AccountDetails;
