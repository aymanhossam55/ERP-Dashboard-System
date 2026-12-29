import { useState } from "react";
import { Form, Input, Button, Select, Upload, Steps, DatePicker, InputNumber, message } from "antd";
import { UserOutlined, FileTextOutlined, UploadOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { RiArrowDropRightLine } from "react-icons/ri";
import useAddEmployee from "../../hooks/employees/AddEmployee";
import type { UploadFile } from "antd/es/upload/interface";
import useFetchDepartments from "../../hooks/departments/AllDepartment";
import useFetchShifts from "../../hooks/shifts/AllShifts";
import useFetchPositions from "../../hooks/positions/AllPositions";
import useFetchBranches from "../../hooks/branches/AllBranches";
import Loader from "../../components/reuse/Loader";
import { toast } from "react-toastify";

const { Step } = Steps;
const { Option } = Select;

const AddEmployee = () => {
    const [current, setCurrent] = useState(0);
    const [validating, setValidating] = useState(false); // cosmetic
    const [form] = Form.useForm();

    const { mutateAsync, isPending, isError, error } = useAddEmployee();
    const { data: allDepartments } = useFetchDepartments();
    const { data: allPositions } = useFetchPositions();
    const { data: allShifts } = useFetchShifts();
    const { data: allBranches } = useFetchBranches();
    const navigate = useNavigate();

    /* ──────────────────────────────────────────────────────────────
     1️⃣  STEP‑FIELD MAP – what must be valid before leaving a step
  ────────────────────────────────────────────────────────────── */
    const stepFields: string[][] = [
        // Step 0 – Personal Info
        ["name", "email", "phone", "password", "date_of_birth", "nationality_id"],
        // Step 1 – Contract Info
        [
            "branch_id",
            "department_id",
            "position_id",
            "shift_id",
            "salary",
            "status",
            "contract_type",
            "marital_status",
            "annual_leave_days",
            "normal_days",
            "sick_days",
            "contract_start_date",
            "contract_end_date",
        ],
        // Step 2 – Attachments (only profile image is required)
        ["imag"],
    ];

    /* ──────────────────────────────────────────────────────────────
     2️⃣  NAVIGATION HELPERS
  ────────────────────────────────────────────────────────────── */
    const next = async () => {
        setValidating(true);
        try {
            await form.validateFields(stepFields[current]); // validate only this step
            setCurrent((prev) => prev + 1);
        } catch (_) {
            /* Errors are displayed automatically by antd */
        } finally {
            setValidating(false);
        }
    };

    const prev = () => setCurrent((prev) => prev - 1);

    /* ──────────────────────────────────────────────────────────────
     3️⃣  FINAL SUBMIT
  ────────────────────────────────────────────────────────────── */
    const handleSubmit = async () => {
        try {
            await form.validateFields(); // validate all before send
            const values = form.getFieldsValue(true);

            const employee = {
                ...values,
                salary: Number(values.salary),
                branch_id: Number(values.branch_id),
                department_id: Number(values.department_id),
                position_id: Number(values.position_id),
                shift_id: values.shift_id ? Number(values.shift_id) : null,
                annual_leave_days: Number(values.annual_leave_days),
                normal_days: Number(values.normal_days),
                sick_days: Number(values.sick_days),
                nationality_id: Number(values.nationality_id),
                contract_start_date: values.contract_start_date.format("YYYY-MM-DD"),
                contract_end_date: values.contract_end_date.format("YYYY-MM-DD"),
                date_of_birth: values.date_of_birth.format("YYYY-MM-DD"),
                imag: values.imag?.[0]?.originFileObj,
                attachments: (values.attachments || []).map((file: UploadFile) => file.originFileObj),
            };

            await mutateAsync(employee);

            form.resetFields();
            setCurrent(0);
            navigate("/all-employees");
        } catch (err) {
            console.error(err);
        }
    };

    /* ──────────────────────────────────────────────────────────────
     4️⃣  RENDER
  ────────────────────────────────────────────────────────────── */
    return (
        <div className="rounded-md bg-white p-6 shadow">
            {/* breadcrumb */}
            <div className="mb-4 flex items-center space-x-2">
                <span className="text-gray-500">Employees</span>
                <RiArrowDropRightLine className="text-gray-400" />
            </div>

            {/* steps header */}
            <Steps
                current={current}
                className="mb-6"
            >
                <Step
                    title="Personal Info"
                    icon={<UserOutlined />}
                />
                <Step
                    title="Contract Info"
                    icon={<FileTextOutlined />}
                />
                <Step
                    title="Attachments"
                    icon={<UploadOutlined />}
                />
            </Steps>

            {/* form */}
            <Form
                form={form}
                layout="vertical"
                className="rounded-md border bg-gray-50 p-6"
            >
                {/* ── STEP 0 ───────────────────────── */}
                {current === 0 && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {/* ... your Personal‑Info fields exactly as before ... */}
                        {/* Name */}
                        <Form.Item
                            label="Name*"
                            name="name"
                            rules={[{ required: true }]}
                            className="font-bold"
                        >
                            <Input
                                placeholder="Enter name"
                                className="h-12 font-normal"
                            />
                        </Form.Item>
                        {/* Email */}
                        <Form.Item
                            label="Email*"
                            name="email"
                            rules={[{ required: true, type: "email" }]}
                            className="font-bold"
                        >
                            <Input
                                placeholder="Enter email"
                                className="h-12 font-normal"
                            />
                        </Form.Item>
                        {/* Phone */}
                        <Form.Item
                            label="Phone*"
                            name="phone"
                            rules={[{ required: true }]}
                            className="font-bold"
                        >
                            <Input
                                placeholder="Enter phone"
                                className="h-12 font-normal"
                            />
                        </Form.Item>
                        {/* Password */}
                        <Form.Item
                            label="Password*"
                            name="password"
                            className="font-bold"
                            rules={[
                                { required: true, message: "Password is required" },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value) return Promise.resolve();
                                        if (value.length < 8) return Promise.reject(new Error("Must be at least 8 characters"));
                                        if (!/[A-Z]/.test(value)) return Promise.reject(new Error("Must include at least one uppercase letter"));
                                        if (!/[a-z]/.test(value)) return Promise.reject(new Error("Must include at least one lowercase letter"));
                                        if (!/[0-9]/.test(value)) return Promise.reject(new Error("Must include at least one number"));
                                        if (!/[!@#$%^&*()[\]{};:'\",.<>/?\\|`~\-+=]/.test(value))
                                            return Promise.reject(new Error("Must include at least one special character"));
                                        return Promise.resolve();
                                    },
                                }),
                            ]}
                        >
                            <Input.Password
                                placeholder="Enter password"
                                className="h-12 font-normal"
                            />
                        </Form.Item>
                        {/* DOB */}
                        <Form.Item
                            label="Date of Birth*"
                            name="date_of_birth"
                            rules={[{ required: true }]}
                            className="font-bold"
                        >
                            <DatePicker
                                style={{ width: "100%" }}
                                className="h-12 font-normal"
                            />
                        </Form.Item>
                        {/* Nationality ID */}
                        <Form.Item
                            label="Nationality ID*"
                            name="nationality_id"
                            rules={[{ required: true }]}
                            className="font-bold"
                        >
                            <Input
                                placeholder="Enter nationality id"
                                className="h-12 font-normal"
                            />
                        </Form.Item>
                    </div>
                )}

                {/* ── STEP 1 ───────────────────────── */}
                {current === 1 && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {/* ... contract‑info fields — unchanged ... */}
                        {/* Branch */}
                        <Form.Item
                            label="Branch*"
                            name="branch_id"
                            rules={[{ required: true, message: "Branch is required" }]}
                            className="font-bold"
                        >
                            <Select
                                placeholder="Please select branch"
                                className="h-12 font-normal"
                                options={allBranches?.map((b) => ({ value: b.id, label: b.name.en })) || []}
                            />
                        </Form.Item>
                        {/* Department */}
                        <Form.Item
                            name="department_id"
                            label="Department*"
                            rules={[{ required: true, message: "Department is required" }]}
                            className="font-bold"
                        >
                            <Select
                                placeholder="Please select department"
                                className="h-12 font-normal"
                                options={allDepartments?.map((d) => ({ value: d.id, label: d.name.en })) || []}
                            />
                        </Form.Item>
                        {/* Position */}
                        <Form.Item
                            label="Position*"
                            name="position_id"
                            rules={[{ required: true, message: "Position is required" }]}
                            className="font-bold"
                        >
                            <Select
                                placeholder="Please select position"
                                className="h-12 font-normal"
                                options={allPositions?.map((p) => ({ value: p.id, label: p.name.en })) || []}
                            />
                        </Form.Item>
                        {/* Shift */}
                        <Form.Item
                            name="shift_id"
                            label="Shift*"
                            rules={[{ required: true, message: "Please select shift" }]}
                            className="font-bold"
                        >
                            <Select
                                placeholder="Select shift"
                                className="h-12 font-normal"
                                options={allShifts?.map((s) => ({ value: s.id, label: s.title.en })) || []}
                            />
                        </Form.Item>
                        {/* Salary */}
                        <Form.Item
                            label="Salary*"
                            name="salary"
                            rules={[
                                { required: true, message: "Salary is required" },
                                { type: "number", min: 1, message: "Salary must be greater than 0" },
                            ]}
                            className="font-bold"
                        >
                            <InputNumber
                                placeholder="Please add salary"
                                style={{ width: "100%" }}
                                className="h-12 font-normal"
                            />
                        </Form.Item>
                        {/* Status */}
                        <Form.Item
                            label="Status*"
                            name="status"
                            rules={[{ required: true }]}
                            className="font-bold"
                        >
                            <Select
                                placeholder="Please select status"
                                className="h-12 font-normal"
                            >
                                {[
                                    "active",
                                    "inactive",
                                    "probation",
                                    "resigned",
                                    "terminated",
                                    "on_leave",
                                    "seconded",
                                    "retired",
                                    "contractor",
                                    "suspended",
                                    "unpaid_leave",
                                    "transferred",
                                    "deceased",
                                ].map((s) => (
                                    <Option
                                        key={s}
                                        value={s}
                                    >
                                        {s}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                        {/* Contract Type */}
                        <Form.Item
                            label="Contract Type*"
                            name="contract_type"
                            rules={[{ required: true }]}
                            className="font-bold"
                        >
                            <Select
                                placeholder="Select contract type"
                                className="h-12 font-normal"
                            >
                                {["full_time", "part_time", "freelancer", "internship"].map((t) => (
                                    <Option
                                        key={t}
                                        value={t}
                                    >
                                        {t}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                        {/* Marital Status */}
                        <Form.Item
                            label="Marital Status*"
                            name="marital_status"
                            rules={[{ required: true }]}
                            className="font-bold"
                        >
                            <Select
                                placeholder="Select marital status"
                                className="h-12 font-normal"
                            >
                                {["single", "married", "divorced", "widowed"].map((m) => (
                                    <Option
                                        key={m}
                                        value={m}
                                    >
                                        {m}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                        {/* Annual Leave Days */}
                        <Form.Item
                            label="Annual Leave Days*"
                            name="annual_leave_days"
                            rules={[{ required: true }]}
                            className="font-bold"
                        >
                            <InputNumber
                                placeholder="Please add annual leave days"
                                style={{ width: "100%" }}
                                className="h-12 font-normal"
                            />
                        </Form.Item>
                        {/* Normal Days */}
                        <Form.Item
                            label="Normal Days*"
                            name="normal_days"
                            rules={[{ required: true }]}
                            className="font-bold"
                        >
                            <InputNumber
                                style={{ width: "100%" }}
                                placeholder="Please add normal days"
                                className="h-12 font-normal"
                            />
                        </Form.Item>
                        {/* Sick Days */}
                        <Form.Item
                            label="Sick Days*"
                            name="sick_days"
                            rules={[{ required: true }]}
                            className="font-bold"
                        >
                            <InputNumber
                                style={{ width: "100%" }}
                                placeholder="Please add sick days"
                                className="h-12 font-normal"
                            />
                        </Form.Item>
                        {/* Contract Start */}
                        <Form.Item
                            label="Contract Start Date*"
                            name="contract_start_date"
                            rules={[{ required: true }]}
                            className="font-bold"
                        >
                            <DatePicker
                                style={{ width: "100%" }}
                                className="h-12 font-normal"
                            />
                        </Form.Item>
                        {/* Contract End */}
                        <Form.Item
                            label="Contract End Date*"
                            name="contract_end_date"
                            rules={[{ required: true }]}
                            className="font-bold"
                        >
                            <DatePicker
                                style={{ width: "100%" }}
                                className="h-12 font-normal"
                            />
                        </Form.Item>
                    </div>
                )}

                {/* ── STEP 2 ───────────────────────── */}
                {current === 2 && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {isPending && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-white bg-opacity-90">
                                <Loader />
                            </div>
                        )}

                        {/* Profile Image */}
                        <Form.Item
                            label="Profile Image*"
                            name="imag"
                            valuePropName="fileList"
                            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
                            rules={[{ required: true, message: "Please upload a profile image" }]}
                            className="font-bold"
                        >
                            <Upload
                                className="font-normal"
                                beforeUpload={() => false}
                                listType="picture"
                            >
                                <Button icon={<UploadOutlined />}>Upload Image</Button>
                            </Upload>
                        </Form.Item>

                        {/* Attachments (optional) */}
                        <Form.Item
                            label="Attachments"
                            name="attachments"
                            valuePropName="fileList"
                            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
                            className="font-bold"
                        >
                            <Upload
                                className="font-normal"
                                beforeUpload={() => false}
                                multiple
                            >
                                <Button icon={<UploadOutlined />}>Upload Attachments</Button>
                            </Upload>
                        </Form.Item>
                    </div>
                )}

                {/* server‑side error */}
                {isError && error ? (
                    <div className="m-auto w-1/2 rounded-lg bg-red-200 p-4 text-center text-red-900">{(error.response?.data as any)?.message}</div>
                ) : null}

                {/* navigation buttons */}
                <div className="mt-6 flex justify-end space-x-2">
                    {current > 0 && <Button onClick={prev}>Previous</Button>}
                    {current < 2 ? (
                        <Button
                            type="primary"
                            className="bg-[#13476D]"
                            onClick={next}
                            loading={validating}
                        >
                            Next
                        </Button>
                    ) : (
                        <Button
                            type="primary"
                            className="bg-[#13476D]"
                            onClick={handleSubmit}
                            loading={isPending}
                        >
                            Add
                        </Button>
                    )}
                </div>
            </Form>
        </div>
    );
};

export default AddEmployee;
