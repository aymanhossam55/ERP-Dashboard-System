import React, { useState } from "react";
import { Form, Input, Button, Select, Upload, Steps, message } from "antd";
import { UserOutlined, FileTextOutlined, UploadOutlined } from "@ant-design/icons";
import { RiArrowDropRightLine } from "react-icons/ri";
import useAddLead from "../../hooks/leads/AddLead";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../../components/reuse/Loader";
import useFetchCountries from "../../hooks/counties/AllCountries";

const { Option } = Select;
const { Step } = Steps;

const AddClient: React.FC = () => {
    // 👇 Explicitly type current step to 0 | 1
    const [current, setCurrent] = useState<0 | 1>(0);
    const [form] = Form.useForm();
    const { mutateAsync, isError, error, isPending } = useAddLead();
    const { data: countriesData } = useFetchCountries();
    const navigate = useNavigate();

    const stepFields: Record<0 | 1, string[]> = {
        0: ["clientName", "email", "gender", "phone", "country"],
        1: ["companyName", "logo"],
    };

    const next = async () => {
        try {
            await form.validateFields(stepFields[current]);
            setCurrent((prev) => (prev + 1) as 0 | 1);
        } catch {
            // Do nothing, AntD will show validation errors
        }
    };

    const prev = () => setCurrent((prev) => (prev - 1) as 0 | 1);

    const handleSubmit = async () => {
        try {
            await form.validateFields();
            const values = form.getFieldsValue(true);

            const logoFile = values.logo?.[0]?.originFileObj;

            const clientData = {
                name: values.clientName,
                email: values.email,
                phone: values.phone,
                gender: values.gender,
                country: values.country,
                type: "client",
                companyName: values.companyName,
                companyAddress: values.address || "",
                companyLogo: logoFile,
                companyPhone: values.officePhone || "",
                notes: values.notes || "",
            };

            await mutateAsync(clientData);
            toast.success("Client added successfully!", { position: "top-center" });
            setCurrent(0);
            form.resetFields();
            navigate("/client");
        } catch (error) {
            console.error("Error submitting form:", error);
        }
    };

    return (
        <div className="rounded-md bg-white p-6 shadow">
            <div className="mb-4 flex items-center space-x-2">
                <span className="text-gray-500">Clients</span>
                <RiArrowDropRightLine className="text-gray-400" />
                <Button
                    type="primary"
                    className="bg-[#13476D]"
                >
                    Add Client
                </Button>
            </div>

            <Steps
                current={current}
                className="mb-6"
            >
                <Step
                    title="Account Details"
                    icon={<UserOutlined />}
                />
                <Step
                    title="Company Details"
                    icon={<FileTextOutlined />}
                />
            </Steps>

            <Form
                form={form}
                layout="vertical"
                className="rounded-md border bg-gray-50 p-6"
            >
                {current === 0 && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Form.Item
                            label="Client Name"
                            name="clientName"
                            rules={[{ required: true, message: "Client name is required" }]}
                        >
                            <Input placeholder="Enter Client Name" />
                        </Form.Item>
                        <Form.Item
                            label="Email Address"
                            name="email"
                            rules={[
                                { required: true, message: "Email is required" },
                                { type: "email", message: "Invalid email" },
                            ]}
                        >
                            <Input placeholder="Enter Email Address" />
                        </Form.Item>
                        <Form.Item
                            label="Gender*"
                            name="gender"
                            rules={[{ required: true, message: "Gender is required" }]}
                        >
                            <Select placeholder="Select Gender">
                                <Option value="male">Male</Option>
                                <Option value="female">Female</Option>
                            </Select>
                        </Form.Item>
                        <Form.Item
                            label="Phone Number"
                            name="phone"
                            rules={[{ required: true, message: "Phone number is required" }]}
                        >
                            <Input placeholder="Enter Phone Number" />
                        </Form.Item>
                        <Form.Item
                            label="Country"
                            name="country"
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
                    </div>
                )}

                {current === 1 && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Form.Item
                            label="Company Name"
                            name="companyName"
                            rules={[{ required: true, message: "Company name is required" }]}
                        >
                            <Input placeholder="Enter Company Name" />
                        </Form.Item>
                        <Form.Item
                            label="Company Address"
                            name="address"
                        >
                            <Input placeholder="Enter Company Address" />
                        </Form.Item>
                        <Form.Item
                            label="Company Logo"
                            name="logo"
                            valuePropName="fileList"
                            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
                        >
                            <Upload
                                beforeUpload={() => false}
                                listType="picture"
                            >
                                <Button icon={<UploadOutlined />}>Upload Logo</Button>
                            </Upload>
                        </Form.Item>
                        <Form.Item
                            label="Office Phone Number"
                            name="officePhone"
                        >
                            <Input placeholder="Enter Office Phone Number" />
                        </Form.Item>
                        <Form.Item
                            label="Notes"
                            name="notes"
                            className="md:col-span-2"
                        >
                            <Input.TextArea
                                rows={4}
                                placeholder="Enter Notes"
                            />
                        </Form.Item>
                    </div>
                )}

                {isPending && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100/80 bg-opacity-50">
                        <Loader />
                    </div>
                )}

                <div className="mt-6 flex justify-end space-x-2">
                    {current > 0 && <Button onClick={prev}>Previous</Button>}
                    {current < 1 ? (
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
                            onClick={handleSubmit}
                        >
                            Add
                        </Button>
                    )}
                </div>

                {isError && <div className="w-full rounded-lg bg-red-200 p-3 text-center text-red-900">{error?.response?.data.message}</div>}
            </Form>
        </div>
    );
};

export default AddClient;
