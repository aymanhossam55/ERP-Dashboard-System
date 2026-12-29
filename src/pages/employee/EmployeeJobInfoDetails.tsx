import { Button, DatePicker, Form, Input, Select, Card, Avatar, Badge, Divider } from "antd";
import { FaUser, FaBuilding, FaFileAlt, FaBriefcase, FaMoneyBillWave, FaCalendarAlt, FaTrash } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import useFetchCurrentEmployee from "../../hooks/employees/GetEmployee";
import { useEffect, useRef } from "react";
import dayjs, { Dayjs } from "dayjs";
import useUpdateEmployee, { TUpdateEmployeePayload } from "../../hooks/employees/UpdateEmployee";
import Loader from "../../components/reuse/Loader";
import useFetchDepartments from "../../hooks/departments/AllDepartment";
import useFetchPositions from "../../hooks/positions/AllPositions";
import useFetchBranches from "../../hooks/branches/AllBranches";
import useFetchShifts from "../../hooks/shifts/AllShifts";
import { toast } from "react-toastify";

type TUpdateEmployeeForm = Omit<TUpdateEmployeePayload, "contract_start_date" | "contract_end_date"> & {
    contract_start_date?: Dayjs | null;
    contract_end_date?: Dayjs | null;
};

const EmployeeJobInfoDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { data, isLoading: employeeFetchDataLoadingState } = useFetchCurrentEmployee(id!);
    const { mutate: updateEmployeeMutate, isPending: employeeUpdateLoadingState, isError, error } = useUpdateEmployee();
    const { data: departmentData, isLoading } = useFetchDepartments();
    const { data: ShiftsData } = useFetchShifts();
    const { data: positionsData, isLoading: positionsLoading } = useFetchPositions();
    const { data: branchsData } = useFetchBranches();
    const [form] = Form.useForm<TUpdateEmployeeForm>();
    const initialDataRef = useRef<TUpdateEmployeeForm | null>(null);

    useEffect(() => {
        if (data) {
            const initialData: TUpdateEmployeeForm = {
                salary: data.salary,
                branch_id: data.branch.id,
                department_id: data.department.id,
                position_id: data.position.id,
                status: data.status,
                contract_type: data.contract_type,
                contract_start_date: data.contract_start_date ? dayjs(data.contract_start_date) : null,
                contract_end_date: data.contract_end_date ? dayjs(data.contract_end_date) : null,
                annual_leave_days: data.annual_leave_days,
                normal_days: data.normal_days,
                sick_days: data.sick_days,
                shift_id: data.shift?.id ?? null,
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

            if (key === "contract_start_date" || key === "contract_end_date") {
                const formattedInitial = initialValue ? (initialValue as Dayjs).format("YYYY-MM-DD") : null;
                const formattedCurrent = value ? (value as Dayjs).format("YYYY-MM-DD") : null;
                if (formattedInitial !== formattedCurrent) {
                    changes[key] = formattedCurrent ?? undefined;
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
                    initialDataRef.current = { ...values };
                },
                onError: () => {
                    toast.error("Failed to update employee data", { position: "top-center" });
                },
            },
        );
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
                                    <FaBriefcase className="mr-2 text-[#13476D]" />
                                    <span>Job Information</span>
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
                                    className="space-y-6"
                                >
                                    {/* Employment Information Section */}
                                    <div>
                                        <h3 className="mb-4 flex items-center text-lg font-semibold text-gray-900">
                                            <FaBriefcase className="mr-2 text-[#13476D]" />
                                            Employment Information
                                        </h3>
                                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                            <Form.Item
                                                name="salary"
                                                label={<span className="font-medium text-gray-700">Salary</span>}
                                                rules={[{ required: true, message: "Please enter employee salary" }]}
                                            >
                                                <Input
                                                    placeholder="Enter Employee Salary"
                                                    size="large"
                                                    className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                                    prefix={<FaMoneyBillWave className="text-gray-400" />}
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="status"
                                                label={<span className="font-medium text-gray-700">Employee Status</span>}
                                                rules={[{ required: true, message: "Please select employee status" }]}
                                            >
                                                <Select
                                                    placeholder="Select employee status"
                                                    size="large"
                                                    className="rounded-lg"
                                                    options={[
                                                        { value: "probation", label: "Probation" },
                                                        { value: "active", label: "Active" },
                                                        { value: "terminated", label: "Terminated" },
                                                    ]}
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="branch_id"
                                                label={<span className="font-medium text-gray-700">Branch</span>}
                                                rules={[{ required: true, message: "Please select the branch" }]}
                                            >
                                                <Select
                                                    placeholder="Select branch"
                                                    size="large"
                                                    className="rounded-lg"
                                                    options={
                                                        branchsData?.map((branch) => ({
                                                            value: branch.id,
                                                            label: branch.name.en,
                                                        })) || []
                                                    }
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="department_id"
                                                label={<span className="font-medium text-gray-700">Department</span>}
                                                rules={[{ required: true, message: "Please select the department" }]}
                                            >
                                                <Select
                                                    placeholder="Select department"
                                                    size="large"
                                                    className="rounded-lg"
                                                    options={
                                                        departmentData?.map((dept) => ({
                                                            value: dept.id,
                                                            label: dept.name.en,
                                                        })) || []
                                                    }
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="position_id"
                                                label={<span className="font-medium text-gray-700">Position</span>}
                                                rules={[{ required: true, message: "Please select the position" }]}
                                            >
                                                <Select
                                                    placeholder="Select position"
                                                    size="large"
                                                    className="rounded-lg"
                                                    options={
                                                        positionsData?.map((position) => ({
                                                            value: position.id,
                                                            label: position.name.en,
                                                        })) || []
                                                    }
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="shift_id"
                                                label={<span className="font-medium text-gray-700">Shift</span>}
                                                rules={[{ required: false, message: "Please select shift" }]}
                                            >
                                                <Select
                                                    placeholder="Select shift"
                                                    size="large"
                                                    className="rounded-lg"
                                                    options={[
                                                        ...(ShiftsData?.map((shift) => ({
                                                            value: shift.id,
                                                            label: shift.title.en,
                                                        })) || []),
                                                    ]}
                                                />
                                            </Form.Item>
                                        </div>
                                    </div>

                                    <Divider />

                                    {/* Contract Information Section */}
                                    <div>
                                        <h3 className="mb-4 flex items-center text-lg font-semibold text-gray-900">
                                            <FaFileAlt className="mr-2 text-[#13476D]" />
                                            Contract Information
                                        </h3>
                                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                            <Form.Item
                                                name="contract_type"
                                                label={<span className="font-medium text-gray-700">Contract Type</span>}
                                                rules={[{ required: true, message: "Please select contract type" }]}
                                            >
                                                <Select
                                                    placeholder="Select contract type"
                                                    size="large"
                                                    className="rounded-lg"
                                                    options={[
                                                        { value: "full_time", label: "Full Time" },
                                                        { value: "part_time", label: "Part Time" },
                                                        { value: "freelance", label: "Freelance" },
                                                    ]}
                                                />
                                            </Form.Item>

                                            <div></div>

                                            <Form.Item
                                                name="contract_start_date"
                                                label={<span className="font-medium text-gray-700">Contract Start Date</span>}
                                                rules={[{ required: true, message: "Please select contract start date" }]}
                                            >
                                                <DatePicker
                                                    className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                                    format="YYYY-MM-DD"
                                                    placeholder="Select start date"
                                                    size="large"
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="contract_end_date"
                                                label={<span className="font-medium text-gray-700">Contract End Date</span>}
                                                rules={[{ required: true, message: "Please select contract end date" }]}
                                            >
                                                <DatePicker
                                                    className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                                    format="YYYY-MM-DD"
                                                    placeholder="Select end date"
                                                    size="large"
                                                />
                                            </Form.Item>
                                        </div>
                                    </div>

                                    <Divider />

                                    {/* Leave Information Section */}
                                    <div>
                                        <h3 className="mb-4 flex items-center text-lg font-semibold text-gray-900">
                                            <FaCalendarAlt className="mr-2 text-[#13476D]" />
                                            Leave Information
                                        </h3>
                                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                            <Form.Item
                                                name="annual_leave_days"
                                                label={<span className="font-medium text-gray-700">Annual Leave Days</span>}
                                                rules={[{ required: true, message: "Please enter annual leave days" }]}
                                            >
                                                <Input
                                                    type="number"
                                                    placeholder="Enter annual leave days"
                                                    size="large"
                                                    className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="normal_days"
                                                label={<span className="font-medium text-gray-700">Normal Days</span>}
                                                rules={[{ required: true, message: "Please enter normal days" }]}
                                            >
                                                <Input
                                                    type="number"
                                                    placeholder="Enter normal days"
                                                    size="large"
                                                    className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                name="sick_days"
                                                label={<span className="font-medium text-gray-700">Sick Days</span>}
                                                rules={[{ required: true, message: "Please enter sick days" }]}
                                            >
                                                <Input
                                                    type="number"
                                                    placeholder="Enter sick days"
                                                    size="large"
                                                    className="rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                                />
                                            </Form.Item>
                                        </div>
                                    </div>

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
                                            onClick={() => form.resetFields()}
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
                                            {employeeUpdateLoadingState ? "Updating..." : "Update Job Information"}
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

export default EmployeeJobInfoDetails;
