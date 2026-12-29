import { Button, Form, Input, Upload, Card, Avatar, Badge } from "antd";
import { FaUser, FaFileInvoice, FaFileAlt, FaBuilding } from "react-icons/fa";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import useUpdateClient from "../../../hooks/clients/UpdateClient";
import Loader from "../../../components/reuse/Loader";
import TextArea from "antd/es/input/TextArea";
import { PiCameraPlusBold } from "react-icons/pi";
import { IoImage } from "react-icons/io5";
import useFetchCurrentClient from "../../../hooks/clients/GetClient";
import useEmployeeSysPermissions from "../../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";
import { toast } from "react-toastify";

const ClientCompanyDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [form] = Form.useForm();

    const { data: fetchCurrentClientData, isLoading: fetchClientState } = useFetchCurrentClient(Number(id));
    const { mutate: updateClientMutate, isPending: mutateLeadPendingState, isSuccess: updateLeadSucessState } = useUpdateClient();

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canViewProjects: EmployeePermissions("view_project"),
    };

    useEffect(() => {
        if (fetchCurrentClientData) {
            form.setFieldsValue({
                company_name: fetchCurrentClientData.company_name || "",
                company_address: fetchCurrentClientData.company_address || "",
                company_logo: fetchCurrentClientData.company_logo || "",
                company_phone: fetchCurrentClientData.company_phone || "",
                notes: fetchCurrentClientData.notes || "",
            });
        }
    }, [fetchCurrentClientData, form]);

    const getUpdatedFields = (values: any) => {
        if (!fetchCurrentClientData) return {};
        const updatedFields: Record<string, any> = {};

        (Object.keys(values) as Array<keyof typeof fetchCurrentClientData>).forEach((key) => {
            if (values[key] !== fetchCurrentClientData[key]) {
                updatedFields[key as string] = values[key];
            }
        });

        return updatedFields;
    };
    const handleUpdate = (values: any) => {
        const updatedData = getUpdatedFields(values);

        if (updatedData.company_logo && Array.isArray(updatedData.company_logo)) {
            const fileObj = updatedData.company_logo[0]?.originFileObj;
            if (fileObj instanceof File) {
                updatedData.company_logo = fileObj;
            } else {
                delete updatedData.company_logo;
            }
        }

        if (Object.keys(updatedData).length === 0) {
            toast.error("No changes found");
            return;
        }

        updateClientMutate({
            id: Number(id),
            ...updatedData,
        });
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
                        <Button danger>Delete</Button>
                    </div>
                </div>
            </div>

            <div className="mx-auto px-6 py-8">
                <div className="grid grid-cols-12 gap-8">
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

                    <div className="col-span-12 lg:col-span-9">
                        <Card
                            className="shadow-sm"
                            title="Company Details"
                        >
                            <div className="relative">
                                {(fetchClientState || mutateLeadPendingState) && (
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
                                            name="company_name"
                                            label="Company Name"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Company name is required" }]}
                                        >
                                            <Input
                                                placeholder="Enter Company Name"
                                                size="large"
                                                className="rounded-lg font-normal"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="company_address"
                                            label="Company Address"
                                            className="font-medium"
                                            rules={[{ required: true, message: "Company address is required" }]}
                                        >
                                            <Input
                                                placeholder="Enter Address"
                                                size="large"
                                                className="rounded-lg font-normal"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="company_phone"
                                            label="Company Phone"
                                            className="font-medium"
                                        >
                                            <Input
                                                placeholder="Enter company phone"
                                                size="large"
                                                className="rounded-lg font-normal"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="notes"
                                            label="Notes"
                                            className="font-medium md:col-span-2"
                                        >
                                            <TextArea
                                                showCount
                                                maxLength={150}
                                                placeholder="Add notes"
                                                style={{ height: 120, resize: "none" }}
                                                className="rounded-lg font-normal"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            className="w-1/2 font-medium"
                                            name="company_logo"
                                            label="Company Logo"
                                        >
                                            <Upload
                                                className="UploadCompanyImage"
                                                listType="picture"
                                                accept="image/*"
                                                beforeUpload={() => false}
                                                onChange={({ fileList }) => form.setFieldsValue({ company_logo: fileList })}
                                                onRemove={() => form.setFieldsValue({ company_logo: [] })}
                                                maxCount={1}
                                            >
                                                <span className="btn btn-outline w-full justify-start border-gray-300 bg-white font-normal">
                                                    <PiCameraPlusBold className="text-xl" />
                                                    {fetchCurrentClientData?.company_logo ? "Change image" : "Upload image"}
                                                </span>
                                            </Upload>
                                        </Form.Item>

                                        {fetchCurrentClientData?.company_logo && (
                                            <Form.Item
                                                label="Current logo"
                                                className="font-medium"
                                            >
                                                <Link
                                                    className="btn btn-outline w-full justify-start border-gray-300 bg-white font-normal"
                                                    target="_blank"
                                                    to={fetchCurrentClientData?.company_logo!}
                                                >
                                                    <IoImage />
                                                    View image
                                                </Link>
                                            </Form.Item>
                                        )}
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
                                            style={{ backgroundColor: "#13476D", borderColor: "#13476D" }}
                                            className="rounded-lg px-6 text-white"
                                        >
                                            Save Changes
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

export default ClientCompanyDetails;
