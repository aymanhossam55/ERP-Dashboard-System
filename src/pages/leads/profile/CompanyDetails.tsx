import { Button, Form, Input, Upload, UploadProps, Card, Avatar, Badge, Divider } from "antd";
import { FaUser, FaFileInvoice, FaFileAlt, FaBuilding, FaEdit, FaTrash, FaPhone, FaMapMarkerAlt, FaStickyNote } from "react-icons/fa";
import { Link, useNavigate, useParams } from "react-router-dom";
import useFetchCurrentLead from "../../../hooks/leads/GetLead";
import { useEffect } from "react";
import useUpdateLead from "../../../hooks/leads/UpdateLeads";
import Loader from "../../../components/reuse/Loader";
import TextArea from "antd/es/input/TextArea";
import { PiCameraPlusBold } from "react-icons/pi";
import { IoImage } from "react-icons/io5";
import useEmployeeSysPermissions from "../../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";
import { toast } from "react-toastify";

const CompanyDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [form] = Form.useForm();

    const { data: fetchCurrentLeadData, isLoading: fetchLeadState } = useFetchCurrentLead(Number(id));
    const { mutate: updateLeadMutate, isPending: mutateLeadPendingState } = useUpdateLead();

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
                company_name: fetchCurrentLeadData.company_name || "",
                company_address: fetchCurrentLeadData.company_address || "",
                company_logo: fetchCurrentLeadData.company_logo || "",
                company_phone: fetchCurrentLeadData.company_phone || "",
                notes: fetchCurrentLeadData.notes || "",
            });
        }
    }, [fetchCurrentLeadData, form]);

    const getUpdatedFields = (values: any) => {
        if (!fetchCurrentLeadData) return {};
        const updatedFields: Record<string, any> = {};

        (Object.keys(values) as Array<keyof typeof fetchCurrentLeadData>).forEach((key) => {
            if (values[key] !== fetchCurrentLeadData[key]) {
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
                delete updatedData.company_logo; // or handle as needed
            }
        }

        if (Object.keys(updatedData).length === 0) {
            toast.error("No changes found", { position: "top-center" });
            return;
        }

        updateLeadMutate({
            id: Number(id),
            ...updatedData,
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
                    {/* Breadcrumb */}
                    <nav className="mb-4 flex items-center space-x-2 text-sm text-gray-500">
                        <span>Leads</span>
                        <span>/</span>
                        <span>#{id}</span>
                        <span>/</span>
                        <span className="font-medium text-gray-900">{fetchCurrentLeadData?.name}</span>
                    </nav>

                    {/* Profile Header */}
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

                    {/* Form Content */}
                    <div className="col-span-12 lg:col-span-9">
                        <Card
                            className="shadow-sm"
                            title={
                                <div className="flex items-center">
                                    <FaBuilding
                                        className="mr-2"
                                        style={{ color: "#13476D" }}
                                    />
                                    <span>Company Details</span>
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
                                            name="company_name"
                                            label={
                                                <div className="flex items-center">
                                                    <FaBuilding className="mr-2 text-gray-500" />
                                                    <span className="font-medium text-gray-700">Company Name</span>
                                                </div>
                                            }
                                            rules={[{ required: true, message: "Company name is required" }]}
                                        >
                                            <Input
                                                placeholder="Enter Company Name"
                                                size="large"
                                                className="rounded-lg border-gray-300"
                                                style={{ borderColor: "#d1d5db" }}
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="company_address"
                                            label={
                                                <div className="flex items-center">
                                                    <FaMapMarkerAlt className="mr-2 text-gray-500" />
                                                    <span className="font-medium text-gray-700">Company Address</span>
                                                </div>
                                            }
                                            rules={[{ required: true, message: "Company address is required" }]}
                                        >
                                            <Input
                                                placeholder="Enter Address"
                                                size="large"
                                                className="rounded-lg border-gray-300"
                                                style={{ borderColor: "#d1d5db" }}
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="company_phone"
                                            label={
                                                <div className="flex items-center">
                                                    <FaPhone className="mr-2 text-gray-500" />
                                                    <span className="font-medium text-gray-700">Company Phone</span>
                                                </div>
                                            }
                                        >
                                            <Input
                                                placeholder="Enter company phone"
                                                size="large"
                                                className="rounded-lg border-gray-300"
                                                style={{ borderColor: "#d1d5db" }}
                                            />
                                        </Form.Item>
                                    </div>

                                    {/* Company Logo Section */}
                                    <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
                                        <h3 className="mb-4 flex items-center text-lg font-semibold text-gray-900">
                                            <IoImage
                                                className="mr-2"
                                                style={{ color: "#13476D" }}
                                            />
                                            Company Logo
                                        </h3>

                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                            <Form.Item
                                                name="company_logo"
                                                label={<span className="font-medium text-gray-700">Upload New Logo</span>}
                                                valuePropName="filelist"
                                                getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
                                            >
                                                <Upload
                                                    className="w-full"
                                                    listType="picture"
                                                    accept="image/*"
                                                    beforeUpload={() => false}
                                                    onRemove={() => form.setFieldsValue({ company_logo: [] })}
                                                    maxCount={1}
                                                >
                                                    <div className="w-full cursor-pointer rounded-lg border-2 border-dashed border-gray-300 p-4 transition-colors duration-200 hover:border-gray-400">
                                                        <div className="flex flex-col items-center justify-center space-y-2">
                                                            <PiCameraPlusBold
                                                                className="text-3xl"
                                                                style={{ color: "#13476D" }}
                                                            />
                                                            <p className="text-sm text-gray-600">
                                                                {fetchCurrentLeadData?.company_logo ? "Change logo" : "Upload logo"}
                                                            </p>
                                                            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                                        </div>
                                                    </div>
                                                </Upload>
                                            </Form.Item>

                                            {fetchCurrentLeadData?.company_logo && (
                                                <Form.Item label={<span className="font-medium text-gray-700">Current Logo</span>}>
                                                    <div className="rounded-lg border border-gray-300 bg-white p-4">
                                                        <div className="mb-3 flex items-center justify-center">
                                                            <img
                                                                src={fetchCurrentLeadData?.company_logo}
                                                                alt="Current company logo"
                                                                className="max-h-20 max-w-20 rounded object-contain"
                                                            />
                                                        </div>
                                                        <Link
                                                            className="flex items-center justify-center space-x-2 text-sm transition-colors hover:text-gray-700"
                                                            target="_blank"
                                                            to={fetchCurrentLeadData?.company_logo!}
                                                            style={{ color: "#13476D" }}
                                                        >
                                                            <IoImage />
                                                            <span>View full size</span>
                                                        </Link>
                                                    </div>
                                                </Form.Item>
                                            )}
                                        </div>
                                    </div>

                                    {/* Notes Section */}
                                    <Form.Item
                                        name="notes"
                                        label={
                                            <div className="flex items-center">
                                                <FaStickyNote className="mr-2 text-gray-500" />
                                                <span className="font-medium text-gray-700">Notes</span>
                                            </div>
                                        }
                                    >
                                        <TextArea
                                            showCount
                                            maxLength={150}
                                            placeholder="Add notes about this company..."
                                            rows={4}
                                            className="resize-none rounded-lg border-gray-300"
                                            style={{ borderColor: "#d1d5db" }}
                                        />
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
                                            {mutateLeadPendingState ? "Saving..." : "Save Changes"}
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

export default CompanyDetails;
