import { Button, DatePicker, Form, Input, Modal, Select, Upload, Card, Avatar, Badge, Divider } from "antd";
import { FaUser, FaBuilding, FaFileAlt, FaTrash, FaCamera, FaEdit } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import useFetchCurrentEmployee from "../../hooks/employees/GetEmployee";
import { useEffect, useRef, useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import useUpdateEmployee, { TUpdateEmployeePayload } from "../../hooks/employees/UpdateEmployee";
import Loader from "../../components/reuse/Loader";
import { RcFile, UploadProps } from "antd/es/upload";
import { PiCameraPlusBold } from "react-icons/pi";
import useDeleteEmployee from "../../hooks/employees/DeleteEmployee";
import { toast } from "react-toastify";

type TUpdateEmployeeForm = Omit<TUpdateEmployeePayload, "date_of_birth"> & {
    date_of_birth?: Dayjs | null;
};

const EmployeeProfileDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [employeeToDelete, setEmployeeToDelete] = useState<number | null>(null);
    const { data, isLoading: employeeFetchDataLoadingState, refetch } = useFetchCurrentEmployee(id!);
    const { mutate: updateEmployeeMutate, isPending: employeeUpdateLoadingState, isError, error } = useUpdateEmployee();
    const { mutate: DeleteEmployee, isPending, error: deleteEmployeeError, isError: isDeleteEmployeeError } = useDeleteEmployee();
    const [form] = Form.useForm<TUpdateEmployeeForm>();
    const initialDataRef = useRef<TUpdateEmployeeForm | null>(null);

    useEffect(() => {
        if (data) {
            const initialData: TUpdateEmployeeForm = {
                name: data.name || "",
                phone: data.phone || "",
                email: data.email || "",
                date_of_birth: data.date_of_birth ? dayjs(data.date_of_birth) : null,
                imag: data.imag || "",
                nationality_id: data.nationality_id ?? undefined,
                marital_status: data.marital_status || "",
                password: "",
            };
            form.setFieldsValue(initialData);
            initialDataRef.current = initialData;
        }
    }, [data, form]);

    const getChangedFields = (values: TUpdateEmployeeForm): Partial<TUpdateEmployeePayload> => {
        const changes: Partial<TUpdateEmployeePayload> = {};
        const initial = initialDataRef.current;
        if (!initial) return changes;

        Object.entries(values).forEach(([key, value]) => {
            const initialValue = initial[key as keyof TUpdateEmployeeForm];

            if (key === "date_of_birth") {
                const formattedInitial = initialValue ? (initialValue as Dayjs).format("YYYY-MM-DD") : null;
                const formattedCurrent = value ? (value as Dayjs).format("YYYY-MM-DD") : null;
                if (formattedInitial !== formattedCurrent) {
                    changes["date_of_birth"] = formattedCurrent ?? undefined;
                }
            } else {
                if (value !== initialValue) {
                    changes[key as keyof TUpdateEmployeePayload] = value as any;
                }
            }
        });

        return changes;
    };

    const handleFormUpdate = (values: TUpdateEmployeeForm) => {
        const changes = getChangedFields(values);
        if (Object.keys(changes).length === 0) {
            toast.error("There are no changes", { position: "top-center" });
            return;
        }
        updateEmployeeMutate(
            { id: id!, data: changes },
            {
                onSuccess: () => {
                    refetch();
                    initialDataRef.current = { ...values };
                },
                onError: () => {
                    toast.error("Failed to update employee data", { position: "top-center" });
                },
            },
        );
    };

    const handleImageUpload = (file: RcFile) => {
        const formData = new FormData();
        formData.append("file", file);

        updateEmployeeMutate(
            { id: id!, data: { imag: file } },
            {
                onSuccess: () => {
                    refetch();
                },
                onError: () => {
                    toast.error("Failed to update image", { position: "top-center" });
                },
            },
        );

        return false; // prevent Ant Design Upload from auto-uploading
    };

    const showDeleteConfirm = (id: number) => {
        setEmployeeToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (employeeToDelete !== null) {
            DeleteEmployee(employeeToDelete);
            setIsModalVisible(false);
            setEmployeeToDelete(null);
            navigate("/all-employees");
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setEmployeeToDelete(null);
    };

    const uploadProps: UploadProps = {
        beforeUpload: handleImageUpload,
        showUploadList: false,
    };

    const navigationItems = [
        {
            key: "profile",
            icon: <FaUser />,
            label: "Profile",
            path: `/all-employees/employeeDetails/profile/${id}`,
        },
        {
            key: "jobInfo",
            icon: <FaBuilding />,
            label: "Job Information",
            path: `/all-employees/employeeDetails/jobInfo/${id}`,
        },
        {
            key: "documents",
            icon: <FaFileAlt />,
            label: "Documents",
            path: `/all-employees/employeeDetails/documents/${id}`,
        },
    ];

    return (
        <>
            <Modal
                open={isModalVisible}
                onCancel={handleCancelDelete}
                footer={null}
                closable={false}
                centered
                className="professional-modal"
            >
                <div className="px-6 py-8">
                    <div className="text-center">
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                            <FaTrash className="text-2xl text-red-600" />
                        </div>
                        <h3 className="mb-2 text-xl font-semibold text-gray-900">Delete Employee</h3>
                        <p className="text-gray-600">Are you sure you want to delete this employee? This action cannot be undone.</p>
                    </div>
                    <div className="mt-8 flex justify-center gap-4">
                        <button
                            className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50"
                            onClick={handleCancelDelete}
                        >
                            Cancel
                        </button>
                        <button
                            className="rounded-lg bg-red-600 px-6 py-3 font-medium text-white transition-colors hover:bg-red-700"
                            onClick={handleConfirmDelete}
                        >
                            Delete Employee
                        </button>
                    </div>
                </div>
            </Modal>

            <div className="min-h-screen bg-gray-50">
                {/* Header Section */}
                <div className="border-b border-gray-200 bg-white">
                    <div className="mx-auto px-6 py-4">
                        <nav className="mb-4 flex items-center space-x-2 text-sm text-gray-500">
                            <span>Employee</span>
                            <span>/</span>
                            <span>#{id}</span>
                            <span>/</span>
                            <span className="font-medium text-gray-900">{employeeFetchDataLoadingState ? "Loading..." : data?.name}</span>
                        </nav>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="relative">
                                    <Avatar
                                        size={64}
                                        src={data?.imag}
                                        className="border-2 border-gray-200"
                                    />
                                    <Upload {...uploadProps}>
                                        <div className="absolute inset-0 flex cursor-pointer items-center justify-center rounded-full bg-black/50 opacity-0 transition-opacity hover:opacity-100">
                                            <FaCamera className="text-white" />
                                        </div>
                                    </Upload>
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">{employeeFetchDataLoadingState ? "Loading..." : data?.name}</h1>
                                    <p className="text-gray-600">{employeeFetchDataLoadingState ? "Loading..." : data?.email}</p>
                                    <Badge
                                        status="success"
                                        text="Active"
                                        className="mt-1"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                <Button
                                    danger
                                    icon={<FaTrash />}
                                    onClick={() => showDeleteConfirm(data?.id!)}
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
                                        <span>Employee Profile</span>
                                    </div>
                                }
                            >
                                <div className="relative">
                                    {(employeeFetchDataLoadingState || employeeUpdateLoadingState) && (
                                        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-white bg-opacity-90">
                                            <Loader />
                                        </div>
                                    )}

                                    <Form
                                        form={form}
                                        layout="vertical"
                                        onFinish={handleFormUpdate}
                                        initialValues={{ marital_status: "" }}
                                        className="space-y-6"
                                    >
                                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                            <Form.Item
                                                name="name"
                                                label={<span className="font-medium text-gray-700">Employee Name</span>}
                                                rules={[{ required: true, message: "Please enter the employee name" }]}
                                            >
                                                <Input
                                                    placeholder="Enter Employee Name"
                                                    size="large"
                                                    className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="phone"
                                                label={<span className="font-medium text-gray-700">Mobile Number</span>}
                                                rules={[{ required: true, message: "Please enter the mobile number" }]}
                                            >
                                                <Input
                                                    placeholder="Enter Mobile Number"
                                                    size="large"
                                                    className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="email"
                                                label={<span className="font-medium text-gray-700">Email Address</span>}
                                                rules={[
                                                    { required: true, message: "Please enter the email address" },
                                                    { type: "email", message: "Please enter a valid email" },
                                                ]}
                                            >
                                                <Input
                                                    placeholder="Enter Email Address"
                                                    size="large"
                                                    className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="date_of_birth"
                                                label={<span className="font-medium text-gray-700">Date of Birth</span>}
                                                rules={[{ required: true, message: "Please select date of birth" }]}
                                            >
                                                <DatePicker
                                                    className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                                    format="YYYY-MM-DD"
                                                    placeholder="Select Date of Birth"
                                                    size="large"
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="nationality_id"
                                                label={<span className="font-medium text-gray-700">National ID</span>}
                                                rules={[{ required: true, message: "Please enter National ID" }]}
                                            >
                                                <Input
                                                    placeholder="Enter National ID"
                                                    size="large"
                                                    className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="marital_status"
                                                label={<span className="font-medium text-gray-700">Marital Status</span>}
                                                rules={[{ required: true, message: "Please select marital status" }]}
                                            >
                                                <Select
                                                    placeholder="Select marital status"
                                                    size="large"
                                                    className="rounded-lg"
                                                    options={[
                                                        { value: "single", label: "Single" },
                                                        { value: "married", label: "Married" },
                                                        { value: "divorced", label: "Divorced" },
                                                        { value: "widowed", label: "Widowed" },
                                                    ]}
                                                />
                                            </Form.Item>
                                        </div>

                                        <Form.Item
                                            name="password"
                                            label={<span className="font-medium text-gray-700">Password</span>}
                                        >
                                            <Input.Password
                                                placeholder="Reset Employee Password"
                                                size="large"
                                                className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                            />
                                        </Form.Item>

                                        {isError && (
                                            <div className="rounded-lg border border-red-200 bg-red-50 p-4">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0">
                                                        <svg
                                                            className="h-5 w-5 text-red-400"
                                                            viewBox="0 0 20 20"
                                                            fill="currentColor"
                                                        >
                                                            <path
                                                                fillRule="evenodd"
                                                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                                                clipRule="evenodd"
                                                            />
                                                        </svg>
                                                    </div>
                                                    <div className="ml-3">
                                                        <h3 className="text-sm font-medium text-red-800">{error.response.data.message}</h3>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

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
                                                disabled={employeeFetchDataLoadingState || employeeUpdateLoadingState}
                                                className="rounded-lg px-6"
                                                style={{
                                                    backgroundColor: "#13476D",
                                                    borderColor: "#13476D",
                                                }}
                                            >
                                                {employeeUpdateLoadingState ? "Updating..." : "Update Employee"}
                                            </Button>
                                        </div>
                                    </Form>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default EmployeeProfileDetails;
