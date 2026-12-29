import { Button, DatePicker, Form, TimePicker, Card, Row, Col } from "antd";
import { CalendarOutlined, ClockCircleOutlined, FileTextOutlined, PaperClipOutlined } from "@ant-design/icons";
import { useForm } from "antd/es/form/Form";
import TextArea from "antd/es/input/TextArea";
import dayjs from "dayjs";
import FilePicker from "../../components/reuse/FilePicker";
import { useEffect, useState } from "react";
import Loader from "../../components/reuse/Loader";
import useCreatePermission from "../../hooks/Permission/RequirePermission";

const RequestPermission = () => {
    const [attachment, setAttachment] = useState<File | null>(null);
    const [form] = useForm();
    const { mutate, isPending, isError, error, isSuccess } = useCreatePermission();

    useEffect(() => {
        if (isSuccess) {
            form.resetFields();
            setAttachment(null);
        }
    }, [isSuccess, form]);

    const onFinish = (values: any) => {
        const { date, timeFrom, timeTo, reason } = values;

        mutate({
            date: dayjs(date).format("YYYY-MM-DD"),
            timeFrom: dayjs(timeFrom).format("HH:mm"),
            timeTo: dayjs(timeTo).format("HH:mm"),
            reason,
            attachment,
        });
    };

    return (
        <div className="min-h-screen p-6">
            <div className="mx-auto">
                {/* Header Section */}
                <div className="mb-8 text-center">
                    <h1 className="mb-2 text-3xl font-bold text-gray-800">Request Permission</h1>
                    <p className="text-gray-600">Submit your permission request for time off during work hours</p>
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
                            {/* Date & Time Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <CalendarOutlined className="text-blue-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Permission Date & Time</h3>
                                </div>

                                <Row gutter={24}>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            name="date"
                                            label={<span className="font-medium text-gray-700">Select Date</span>}
                                            rules={[{ required: true, message: "Please select a date" }]}
                                        >
                                            <DatePicker
                                                className="w-full rounded-lg"
                                                size="large"
                                                placeholder="Choose permission date"
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label={<span className="font-medium text-gray-700">Time Range</span>}
                                            required
                                        >
                                            <div className="flex gap-3">
                                                <Form.Item
                                                    name="timeFrom"
                                                    noStyle
                                                    rules={[{ required: true, message: "Select start time" }]}
                                                >
                                                    <TimePicker
                                                        use12Hours
                                                        className="flex-1 rounded-lg"
                                                        size="large"
                                                        format="HH:mm"
                                                        placeholder="From"
                                                    />
                                                </Form.Item>
                                                <span className="flex items-center font-medium text-gray-400">to</span>
                                                <Form.Item
                                                    name="timeTo"
                                                    noStyle
                                                    rules={[{ required: true, message: "Select end time" }]}
                                                >
                                                    <TimePicker
                                                        use12Hours
                                                        className="flex-1 rounded-lg"
                                                        size="large"
                                                        format="HH:mm"
                                                        placeholder="To"
                                                    />
                                                </Form.Item>
                                            </div>
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </div>

                            {/* Permission Details Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <FileTextOutlined className="text-purple-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Permission Details</h3>
                                </div>

                                <Form.Item
                                    name="reason"
                                    label={<span className="font-medium text-gray-700">Reason for Permission</span>}
                                    rules={[{ required: true, message: "Please provide a reason for your permission request" }]}
                                >
                                    <TextArea
                                        showCount
                                        placeholder="Please describe the reason for your permission request..."
                                        className="rounded-lg"
                                        style={{ height: 120, resize: "none" }}
                                        maxLength={500}
                                    />
                                </Form.Item>
                            </div>

                            {/* Supporting Documents Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <PaperClipOutlined className="text-cyan-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Supporting Documents</h3>
                                </div>

                                <Form.Item
                                    name="attachment"
                                    label={<span className="font-medium text-gray-700">Upload Supporting Document</span>}
                                    valuePropName="file"
                                    getValueFromEvent={(files: File[]) => files[0]}
                                    rules={[{ required: true, message: "Please attach a supporting document" }]}
                                    extra="Upload any relevant documents to support your permission request"
                                >
                                    <div className="rounded-xl border-2 border-dashed border-gray-200 p-4 transition-all duration-200 hover:border-cyan-400 hover:bg-cyan-50">
                                        <FilePicker
                                            multiple={false}
                                            onFilesChange={(files) => {
                                                form.setFieldsValue({ attachment: files[0] });
                                                setAttachment(files[0] ?? null);
                                            }}
                                        />
                                    </div>
                                </Form.Item>

                                {/* Display selected file */}
                                {attachment && (
                                    <div className="mt-4 rounded-xl bg-gray-50 p-4">
                                        <div className="mb-2 flex items-center gap-2">
                                            <PaperClipOutlined className="text-gray-600" />
                                            <span className="font-medium text-gray-700">Selected Document:</span>
                                        </div>
                                        <div className="flex items-center gap-3 rounded-lg border border-gray-100 bg-white p-3 shadow-sm">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-100">
                                                <PaperClipOutlined className="text-sm text-cyan-600" />
                                            </div>
                                            <div className="flex-1">
                                                <span className="font-medium text-gray-800">{attachment.name}</span>
                                                <div className="text-sm text-gray-500">{(attachment.size / 1024 / 1024).toFixed(2)} MB</div>
                                            </div>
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
                                        Submit Permission Request
                                    </Button>
                                </Form.Item>
                            </div>
                        </Form>

                        {/* Error Message */}
                        {isError && (
                            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                                <div className="font-medium text-red-800">
                                    {error?.response?.data.message || "An error occurred while submitting your permission request"}
                                </div>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default RequestPermission;
