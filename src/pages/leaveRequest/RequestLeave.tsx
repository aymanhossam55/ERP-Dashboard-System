import { Button, DatePicker, Form, Select, Card, Row, Col } from "antd";
import { CalendarOutlined, FileTextOutlined, ClockCircleOutlined, PaperClipOutlined } from "@ant-design/icons";
import { useForm } from "antd/es/form/Form";
import TextArea from "antd/es/input/TextArea";
import { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import FilePicker from "../../components/reuse/FilePicker";
import useCreateLeave from "../../hooks/LeaveRequest/useCreateLeave";
import Loader from "../../components/reuse/Loader";

const RequestLeave = () => {
    const [attachments, setAttachments] = useState<File[]>([]);
    const [form] = useForm();
    const { mutate, isSuccess, isError, error, isPending } = useCreateLeave();

    useEffect(() => {
        if (isSuccess) {
            form.resetFields();
            setAttachments([]);
        }
    }, [isSuccess, form]);

    // watch the "Date From" field so we can disable earlier dates in "Date To"
    const dateFrom = Form.useWatch<Dayjs | undefined>("start_date", form);

    const onFinish = (values: any) => {
        mutate({
            start_date: values.start_date.format("YYYY-MM-DD"),
            end_date: values.end_date.format("YYYY-MM-DD"),
            type: values.type,
            reason: values.reason,
            attachments,
        });
    };

    return (
        <div className="min-h-screen p-6">
            <div className="mx-auto">
                {/* Header Section */}
                <div className="mb-8 text-center">
                    <h1 className="mb-2 text-3xl font-bold text-gray-800">Request Leave</h1>
                    <p className="text-gray-600">Submit your leave request by filling out the details below</p>
                </div>

                <Card
                    className="relative overflow-hidden rounded-2xl border-0 shadow-2xl"
                    bodyStyle={{ padding: 0 }}
                >
                    {/* Loading Overlay */}
                    {isPending && (
                        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/90 backdrop-blur-sm">
                            <Loader />
                        </div>
                    )}

                    {/* Form Container */}
                    <div className="bg-white p-8">
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={onFinish}
                            className="space-y-6"
                        >
                            {/* Leave Duration Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <CalendarOutlined className="text-blue-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Leave Duration</h3>
                                </div>

                                <Row gutter={24}>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            name="start_date"
                                            label={<span className="font-medium text-gray-700">Start Date</span>}
                                            rules={[{ required: true, message: "Please select a start date" }]}
                                        >
                                            <DatePicker
                                                className="w-full rounded-lg"
                                                size="large"
                                                placeholder="Select start date"
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            name="end_date"
                                            label={<span className="font-medium text-gray-700">End Date</span>}
                                            rules={[{ required: true, message: "Please select an end date" }]}
                                        >
                                            <DatePicker
                                                className="w-full rounded-lg"
                                                size="large"
                                                placeholder="Select end date"
                                                disabledDate={(current) => !!dateFrom && current && current.isBefore(dateFrom, "day")}
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </div>

                            {/* Leave Type Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <ClockCircleOutlined className="text-orange-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Leave Type</h3>
                                </div>

                                <Form.Item
                                    name="type"
                                    label={<span className="font-medium text-gray-700">Type of Leave</span>}
                                    rules={[{ required: true, message: "Please choose a leave type" }]}
                                >
                                    <Select
                                        className="rounded-lg"
                                        size="large"
                                        placeholder="Select leave type"
                                        options={[
                                            { value: "normal", label: "Normal Leave" },
                                            { value: "sick", label: "Sick Leave" },
                                        ]}
                                    />
                                </Form.Item>
                            </div>

                            {/* Leave Details Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <FileTextOutlined className="text-purple-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Leave Details</h3>
                                </div>

                                <Form.Item
                                    name="reason"
                                    label={<span className="font-medium text-gray-700">Reason for Leave</span>}
                                    rules={[{ required: true, message: "Please provide a reason for your leave" }]}
                                >
                                    <TextArea
                                        showCount
                                        placeholder="Please describe the reason for your leave request..."
                                        className="rounded-lg"
                                        style={{ height: 120, resize: "none" }}
                                        maxLength={500}
                                    />
                                </Form.Item>
                            </div>

                            {/* Attachments Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <PaperClipOutlined className="text-cyan-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Supporting Documents</h3>
                                </div>

                                <Form.Item
                                    name="attachments"
                                    label={<span className="font-medium text-gray-700">Upload Supporting Documents</span>}
                                    rules={[{ required: true, message: "Please attach supporting documents" }]}
                                    extra="Upload medical certificates, official documents, or other supporting files"
                                >
                                    <div className="rounded-xl border-2 border-dashed border-gray-200 p-4 transition-all duration-200 hover:border-cyan-400 hover:bg-cyan-50">
                                        <FilePicker
                                            multiple={false}
                                            onFilesChange={setAttachments}
                                        />
                                    </div>
                                </Form.Item>

                                {/* Display selected files */}
                                {attachments.length > 0 && (
                                    <div className="mt-4 rounded-xl bg-gray-50 p-4">
                                        <div className="mb-2 flex items-center gap-2">
                                            <PaperClipOutlined className="text-gray-600" />
                                            <span className="font-medium text-gray-700">Selected Files:</span>
                                        </div>
                                        <div className="space-y-2">
                                            {attachments.map((file, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center gap-3 rounded-lg border border-gray-100 bg-white p-3 shadow-sm"
                                                >
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-100">
                                                        <PaperClipOutlined className="text-sm text-cyan-600" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <span className="font-medium text-gray-800">{file.name}</span>
                                                        <div className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Submit Button */}
                            <div className="pt-6">
                                <Form.Item className="mb-0">
                                    <Button
                                        htmlType="submit"
                                        type="primary"
                                        size="large"
                                        className="h-12 w-full transform rounded-xl border-0 bg-[#0F3C5B] font-semibold text-white shadow-lg transition-all duration-200 hover:bg-[#13476D]"
                                    >
                                        Submit Leave Request
                                    </Button>
                                </Form.Item>
                            </div>
                        </Form>

                        {/* Error Message */}
                        {isError && (
                            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                                <div className="font-medium text-red-800">
                                    {error?.response?.data.message || "An error occurred while submitting your leave request"}
                                </div>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default RequestLeave;
