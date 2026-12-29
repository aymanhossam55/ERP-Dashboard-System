import React, { useState } from "react";
import { Form, Input, Button, Select, Steps, InputNumber, message } from "antd";
import { HomeOutlined, EnvironmentOutlined, CalendarOutlined } from "@ant-design/icons";
import { RiArrowDropRightLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import useCreateBranch from "../../hooks/branches/useAddBranch";
import useFetchShifts from "../../hooks/shifts/AllShifts";
import { toast } from "react-toastify";
import useFetchCountries from "../../hooks/counties/AllCountries";

const { Step } = Steps;
const { Option } = Select;

const AddBranch: React.FC = () => {
    const [current, setCurrent] = useState(0);
    const [form] = Form.useForm();
    const { mutateAsync, isPending } = useCreateBranch();
    const navigate = useNavigate();
    const { data: shiftsData, isLoading: ShiftsLoading } = useFetchShifts();
    const { data: countriesData } = useFetchCountries();

    // Field groups by step
    const stepFieldGroups: string[][] = [
        ["nameEn", "nameAr", "phone", "email", "address", "shiftId"], // Step 0
        ["countryId", "cityEn", "cityAr", "longitude", "latitude"], // Step 1
        ["annualLeaveDays", "normalDays", "sickDays"], // Step 2
    ];

    /* ---------------- Handlers ---------------- */

    const next = async () => {
        try {
            await form.validateFields(stepFieldGroups[current]);
            setCurrent((prev) => prev + 1);
        } catch {
            // Ant Design will handle showing validation errors
        }
    };

    const prev = () => setCurrent((prev) => prev - 1);

    const onSubmit = async () => {
        try {
            await form.validateFields(); // Validate all fields
            const v = form.getFieldsValue(true);

            const payload = {
                name: { en: v.nameEn, ar: v.nameAr },
                country_id: v.countryId,
                city: { en: v.cityEn, ar: v.cityAr },
                phone: v.phone,
                address: v.address,
                email: v.email,
                annual_leave_days: Number(v.annualLeaveDays),
                normal_days: Number(v.normalDays),
                sick_days: Number(v.sickDays),
                long: Number(v.longitude),
                lat: Number(v.latitude),
                shift_id: v.shiftId,
            };

            await mutateAsync(payload);
            toast.success("Branch created successfully!", { position: "top-center" });
            form.resetFields();
            navigate("/all-branches");
        } catch (err) {
            toast.error("Please fill in the required fields.", { position: "top-center" });
        }
    };

    /* ---------------- UI ---------------- */

    return (
        <div className="rounded-md bg-white p-6 shadow">
            {/* breadcrumb */}
            <div className="mb-4 flex items-center space-x-2">
                <span className="text-gray-500">Branches</span>
                <RiArrowDropRightLine className="text-gray-400" />
                <Button
                    type="primary"
                    className="bg-[#13476D]"
                >
                    Add Branch
                </Button>
            </div>

            {/* stepper */}
            <Steps
                current={current}
                className="mb-6"
            >
                <Step
                    title="General"
                    icon={<HomeOutlined />}
                />
                <Step
                    title="Location"
                    icon={<EnvironmentOutlined />}
                />
                <Step
                    title="Leave Policy"
                    icon={<CalendarOutlined />}
                />
            </Steps>

            {/* form */}
            <Form
                form={form}
                layout="vertical"
                className="rounded-md border bg-gray-50 p-6"
            >
                {/* ------ STEP 0: General ------ */}
                {current === 0 && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Form.Item
                            label="Branch Name (EN)*"
                            name="nameEn"
                            rules={[{ required: true }]}
                        >
                            <Input placeholder="Cairo HQ" />
                        </Form.Item>
                        <Form.Item
                            label="Branch Name (AR)*"
                            name="nameAr"
                            rules={[{ required: true }]}
                        >
                            <Input placeholder="الفرع الرئيسي" />
                        </Form.Item>
                        <Form.Item
                            label="Phone*"
                            name="phone"
                            rules={[{ required: true }]}
                        >
                            <Input placeholder="+20 2‑xxxxxxx" />
                        </Form.Item>
                        <Form.Item
                            label="Email*"
                            name="email"
                            rules={[{ required: true, type: "email" }]}
                        >
                            <Input placeholder="branch@example.com" />
                        </Form.Item>
                        <Form.Item
                            label="Address"
                            name="address"
                        >
                            <Input placeholder="Street, City, Country" />
                        </Form.Item>
                        <Form.Item
                            label="Shift*"
                            name="shiftId"
                            rules={[{ required: true }]}
                        >
                            <Select
                                placeholder="Select shift"
                                loading={ShiftsLoading} // shows a spinner while fetching
                                optionFilterProp="children" // enables built‑in search
                                showSearch
                            >
                                {shiftsData?.map((shift) => (
                                    <Option
                                        key={shift.id}
                                        value={shift.id}
                                    >
                                        {/* adjust the label to match your API shape */}
                                        {shift.title.en}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </div>
                )}

                {/* ------ STEP 1: Location ------ */}
                {current === 1 && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Form.Item
                            label="Country*"
                            name="countryId"
                            rules={[{ required: true }]}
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
                        <Form.Item
                            label="City (EN)*"
                            name="cityEn"
                            rules={[{ required: true }]}
                        >
                            <Input placeholder="Cairo" />
                        </Form.Item>
                        <Form.Item
                            label="City (AR)*"
                            name="cityAr"
                            rules={[{ required: true }]}
                        >
                            <Input placeholder="القاهرة" />
                        </Form.Item>
                        <Form.Item
                            label="Longitude*"
                            name="longitude"
                        >
                            <InputNumber
                                placeholder="31.2357"
                                style={{ width: "100%" }}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Latitude*"
                            name="latitude"
                        >
                            <InputNumber
                                placeholder="30.0444"
                                style={{ width: "100%" }}
                            />
                        </Form.Item>
                    </div>
                )}

                {/* ------ STEP 2: Leave Policy ------ */}
                {current === 2 && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <Form.Item
                            label="Annual Leave Days*"
                            name="annualLeaveDays"
                            rules={[{ required: true, type: "number" }]}
                        >
                            <InputNumber
                                min={0}
                                style={{ width: "100%" }}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Normal Days*"
                            name="normalDays"
                            rules={[{ required: true, type: "number" }]}
                        >
                            <InputNumber
                                min={0}
                                style={{ width: "100%" }}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Sick Days*"
                            name="sickDays"
                            rules={[{ required: true, type: "number" }]}
                        >
                            <InputNumber
                                min={0}
                                style={{ width: "100%" }}
                            />
                        </Form.Item>
                    </div>
                )}

                {/* nav buttons */}
                <div className="mt-6 flex justify-end space-x-2">
                    {current > 0 && <Button onClick={prev}>Previous</Button>}
                    {current < 2 ? (
                        <Button
                            type="primary"
                            className="bg-[#13476D]"
                            onClick={next}
                        >
                            Next
                        </Button>
                    ) : (
                        <Button
                            type="primary"
                            className="bg-[#13476D]"
                            loading={isPending}
                            onClick={onSubmit}
                        >
                            Add
                        </Button>
                    )}
                </div>
            </Form>
        </div>
    );
};

export default AddBranch;
