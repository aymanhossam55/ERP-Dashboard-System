import React, { useEffect } from "react";
import { Form, Input, InputNumber, Button, DatePicker, Select, Typography, message, Spin, Card, Divider } from "antd";
import { EditOutlined, SaveOutlined, DollarOutlined, CalendarOutlined, FileTextOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import Loader from "../../components/reuse/Loader";
import useUpdateInvoices from "../../hooks/invoices/UpdateInvoice";
import { useNavigate, useParams } from "react-router-dom";
import useFetchCurrentInvoice from "../../hooks/invoices/GetInvoice";
import { toast } from "react-toastify";

const { Option } = Select;
const { Title, Text } = Typography;

export type InvoiceStatus = "pending" | "confirmed";

const UpdateInvoice: React.FC = () => {
    const [form] = Form.useForm();
    const { id: invoiceID } = useParams();
    const { data: invoiceData, isLoading: isLoadingInvoice } = useFetchCurrentInvoice(Number(invoiceID) || 0);
    const { mutate: updateInvoiceMutate, isPending: isUpdating, isError, error } = useUpdateInvoices();
    const navigate = useNavigate();

    useEffect(() => {
        if (invoiceData) {
            form.setFieldsValue({
                ...invoiceData,
                due_date: dayjs(invoiceData.due_date),
            });
        }
    }, [invoiceData, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            const formattedData = {
                ...values,
                due_date: values.due_date.format("YYYY-MM-DD"),
                InvoiceID: invoiceData?.id,
                project_id: invoiceData?.project_id,
            };

            updateInvoiceMutate(formattedData, {
                onSuccess: () => {
                    toast.success("Invoice updated successfully", { position: "top-center" });
                },
                onError: () => {
                    toast.error("Failed to update invoice", { position: "top-center" });
                },
            });
        } catch (err) {
            console.error("Validation Failed:", err);
        }
    };

    if (isLoadingInvoice || !invoiceData) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <div className="rounded-lg bg-white p-8 shadow-lg">
                    <Loader />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto">
                {/* Header Section */}
                <div className="mb-8">
                    <div className="mb-2 flex items-center gap-3">
                        <EditOutlined className="text-2xl text-blue-600" />
                        <Title
                            level={2}
                            className="!mb-0 text-gray-800"
                        >
                            Update Invoice #{invoiceID}
                        </Title>
                    </div>
                    <Text className="text-gray-600">Modify invoice details and update the information below</Text>
                </div>

                {/* Main Content Card */}
                <Card
                    className="border-0 shadow-lg"
                    style={{ borderRadius: "12px" }}
                >
                    {isUpdating && (
                        <div className="absolute inset-0 z-50 flex items-center justify-center rounded-lg bg-white/90 backdrop-blur-sm">
                            <div className="text-center">
                                <Loader />
                                <Text className="mt-4 text-gray-600">Updating invoice...</Text>
                            </div>
                        </div>
                    )}

                    <Form
                        form={form}
                        layout="vertical"
                        className="relative"
                    >
                        {/* Invoice Details Section */}
                        <div className="mb-8">
                            <div className="mb-6 flex items-center gap-2">
                                <FileTextOutlined className="text-lg text-blue-600" />
                                <Title
                                    level={4}
                                    className="!mb-0 text-gray-800"
                                >
                                    Invoice Details
                                </Title>
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Invoice Name</span>}
                                    name="name"
                                    rules={[{ required: true, message: "Please enter invoice name" }]}
                                >
                                    <Input
                                        placeholder="Enter invoice name"
                                        className="h-10"
                                        style={{ borderRadius: "8px" }}
                                    />
                                </Form.Item>

                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Status</span>}
                                    name="status"
                                    rules={[{ required: true, message: "Please select status" }]}
                                >
                                    <Select
                                        placeholder="Select status"
                                        className="h-10"
                                        style={{ borderRadius: "8px" }}
                                    >
                                        <Option value="pending">
                                            <span className="flex items-center gap-2">
                                                <span className="h-2 w-2 rounded-full bg-orange-400"></span>
                                                Pending
                                            </span>
                                        </Option>
                                        <Option value="confirmed">
                                            <span className="flex items-center gap-2">
                                                <span className="h-2 w-2 rounded-full bg-green-400"></span>
                                                Confirmed
                                            </span>
                                        </Option>
                                    </Select>
                                </Form.Item>
                            </div>
                        </div>

                        <Divider className="my-8" />

                        {/* Financial Details Section */}
                        <div className="mb-8">
                            <div className="mb-6 flex items-center gap-2">
                                <DollarOutlined className="text-lg text-green-600" />
                                <Title
                                    level={4}
                                    className="!mb-0 text-gray-800"
                                >
                                    Financial Details
                                </Title>
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Quantity</span>}
                                    name="quantity"
                                    rules={[{ required: true, message: "Please enter quantity" }]}
                                >
                                    <InputNumber
                                        min={1}
                                        className="h-10 w-full"
                                        placeholder="Enter quantity"
                                        style={{ borderRadius: "8px" }}
                                    />
                                </Form.Item>

                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Unit Price</span>}
                                    name="price"
                                    rules={[{ required: true, message: "Please enter price" }]}
                                >
                                    <InputNumber
                                        min={0}
                                        step={0.01}
                                        className="h-10 w-full"
                                        placeholder="Enter price"
                                        style={{ borderRadius: "8px" }}
                                        prefix="$"
                                    />
                                </Form.Item>

                                <Form.Item
                                    label={<span className="font-medium text-gray-700">VAT (%)</span>}
                                    name="vat"
                                    rules={[{ required: true, message: "Please enter VAT" }]}
                                >
                                    <InputNumber
                                        className="h-10 w-full"
                                        placeholder="Enter VAT"
                                        style={{ borderRadius: "8px" }}
                                        suffix="%"
                                    />
                                </Form.Item>

                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Total Amount</span>}
                                    name="total"
                                    rules={[{ required: true, message: "Please enter total amount" }]}
                                >
                                    <InputNumber
                                        min={0}
                                        step={0.01}
                                        className="h-10 w-full"
                                        placeholder="Enter total"
                                        style={{ borderRadius: "8px" }}
                                        prefix="$"
                                    />
                                </Form.Item>

                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Client VAT</span>}
                                    name="client_vat"
                                >
                                    <Input
                                        placeholder="Enter client VAT"
                                        className="h-10"
                                        style={{ borderRadius: "8px" }}
                                    />
                                </Form.Item>

                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Due Date</span>}
                                    name="due_date"
                                    rules={[{ required: true, message: "Please select due date" }]}
                                >
                                    <DatePicker
                                        className="h-10 w-full"
                                        format="YYYY-MM-DD"
                                        style={{ borderRadius: "8px" }}
                                        suffixIcon={<CalendarOutlined className="text-gray-400" />}
                                    />
                                </Form.Item>
                            </div>
                        </div>

                        {/* Error Message */}
                        {isError && (
                            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-2 rounded-full bg-red-500"></div>
                                    <Text className="font-medium text-red-800">Error</Text>
                                </div>
                                <Text className="mt-1 text-red-700">
                                    {error?.response?.data?.error || "An error occurred while updating the invoice"}
                                </Text>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex justify-end gap-4 border-t border-gray-200 pt-6">
                            <Button
                                onClick={() => navigate(-1)}
                                size="large"
                                className="px-8"
                                style={{ borderRadius: "8px", height: "44px" }}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="primary"
                                size="large"
                                icon={<SaveOutlined />}
                                onClick={handleSubmit}
                                loading={isUpdating}
                                className="bg-[#13476D] px-8"
                                style={{ borderRadius: "8px", height: "44px" }}
                            >
                                Update Invoice
                            </Button>
                        </div>
                    </Form>
                </Card>
            </div>
        </div>
    );
};

export default UpdateInvoice;
