// pages/branches/UpdateBranch.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Form, Input, InputNumber, Select, Steps, Button, Spin, message } from "antd";
import { HomeOutlined, EnvironmentOutlined, CalendarOutlined } from "@ant-design/icons";
import { RiArrowDropRightLine } from "react-icons/ri";
import useFetchShifts from "../../hooks/shifts/AllShifts";
import useFetchBranch from "../../hooks/branches/useFetchBranch";
import useUpdateBranch from "../../hooks/branches/UpdateBranch";
import { toast } from "react-toastify";
import useFetchCountries from "../../hooks/counties/AllCountries";

const { Step } = Steps;
const { Option } = Select;

/* ────────────────────────────────── */

const UpdateBranch: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [current, setCurrent] = useState(0);
    const [form] = Form.useForm();
    const [initialValues, setInitialValues] = useState<Record<string, any> | null>(null);
    const { data: countriesData } = useFetchCountries();
    /* data */
    const { data: branchData, isLoading: branchLoading } = useFetchBranch(Number(id));
    const { data: shiftsData, isLoading: shiftsLoading } = useFetchShifts();
    const { mutateAsync, isPending } = useUpdateBranch();

    /* pre‑fill */
    useEffect(() => {
        if (!branchData) return;
        const v = {
            nameEn: branchData.data.name.en,
            nameAr: branchData.data.name.ar,
            phone: branchData.data.phone,
            email: branchData.data.email,
            address: branchData.data.address,
            shiftId: branchData.data.shift?.id,
            countryId: branchData.data.country.id,
            cityEn: branchData.data.city.en,
            cityAr: branchData.data.city.ar,
            longitude: branchData.data.long,
            latitude: branchData.data.lat,
            annualLeaveDays: branchData.data.annual_leave_days,
            normalDays: branchData.data.normal_days,
            sickDays: branchData.data.sick_days,
        };
        setInitialValues(v);
        form.setFieldsValue(v);
    }, [branchData, form]);

    /* wizard grouping – identical to AddBranch */
    const stepFieldGroups = [
        ["nameEn", "nameAr", "phone", "email", "address", "shiftId"],
        ["countryId", "cityEn", "cityAr", "longitude", "latitude"],
        ["annualLeaveDays", "normalDays", "sickDays"],
    ];

    const next = async () => {
        try {
            await form.validateFields(stepFieldGroups[current]);
            setCurrent((c) => c + 1);
        } catch {
            /* AntD shows validation errors */
        }
    };
    const prev = () => setCurrent((c) => c - 1);

    /* build diff‑only payload */
    const onSubmit = async () => {
        try {
            await form.validateFields();
            const v = form.getFieldsValue(true);

            /* send ALL fields, identical to AddBranch */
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

            await mutateAsync({ id: Number(id), data: payload });
            navigate("/all-branches");
        } catch {
            toast.error("Update Failed.", { position: "top-center" });
        }
    };

    /* loading */
    if (branchLoading || !branchData) return <Spin className="mt-10 block text-center" />;

    /* ─────────── UI identical to AddBranch ─────────── */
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
                    Update Branch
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
                {/* STEP 0 */}
                {current === 0 && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Form.Item
                            label="Branch Name (EN)*"
                            name="nameEn"
                            rules={[{ required: true }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            label="Branch Name (AR)*"
                            name="nameAr"
                            rules={[{ required: true }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            label="Phone*"
                            name="phone"
                            rules={[{ required: true }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            label="Email*"
                            name="email"
                            rules={[{ required: true, type: "email" }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            label="Address"
                            name="address"
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            label="Shift*"
                            name="shiftId"
                            rules={[{ required: true }]}
                        >
                            <Select
                                placeholder="Select shift"
                                loading={shiftsLoading}
                                showSearch
                                optionFilterProp="children"
                            >
                                {shiftsData?.map((s) => (
                                    <Option
                                        key={s.id}
                                        value={s.id}
                                    >
                                        {s.title.en}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </div>
                )}

                {/* STEP 1 */}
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
                                        value={country.id}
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
                            <Input />
                        </Form.Item>
                        <Form.Item
                            label="City (AR)*"
                            name="cityAr"
                            rules={[{ required: true }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            label="Longitude*"
                            name="longitude"
                        >
                            <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                        <Form.Item
                            label="Latitude*"
                            name="latitude"
                        >
                            <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                    </div>
                )}

                {/* STEP 2 */}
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
                            Update
                        </Button>
                    )}
                </div>
            </Form>
        </div>
    );
};

export default UpdateBranch;
