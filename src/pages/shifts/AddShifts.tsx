import React from "react";
import { Form, Input, Button, DatePicker, TimePicker, Typography, message } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import useAddShift from "../../hooks/shifts/useAddShift";
import Loader from "../../components/reuse/Loader";
import { toast } from "react-toastify";

const { Title, Text } = Typography;

const AddShift: React.FC = () => {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const { mutate: addShiftMutate, isPending: addShiftLoadState } = useAddShift();

    const handleFinish = (values: any) => {
        const [dateFrom, dateTo] = values.dateRange || [];
        const [timeFrom, timeTo] = values.timeRange || [];

        const payload = {
            title: {
                en: values.titleEn?.trim(),
                ar: values.titleAr?.trim(),
            },
            date_from: dayjs(dateFrom).format("YYYY-MM-DD"),
            date_to: dayjs(dateTo).format("YYYY-MM-DD"),
            time_from: dayjs(timeFrom).format("HH:mm"),
            time_to: dayjs(timeTo).format("HH:mm"),
        };

        addShiftMutate(payload, {
            onSuccess: () => {
                form.resetFields();
                toast.success("Shift created successfully", { position: "top-center" });
                navigate("/all-shifts");
            },
        });
    };

    return (
        <div className="relative rounded-md bg-white p-6 shadow">
            <div className="mb-4 flex items-center justify-between">
                <Button
                    type="link"
                    icon={<ArrowLeftOutlined />}
                    onClick={() => navigate(-1)}
                    className="text-[#13476D] hover:text-[#0f3957]"
                >
                    Back
                </Button>
                <Title
                    level={4}
                    className="!mb-0 text-[#13476D]"
                >
                    Add New Shift
                </Title>
            </div>

            {/* Loading Overlay */}
            {addShiftLoadState && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100/80 bg-opacity-50">
                    <Loader />
                </div>
            )}

            <Form
                form={form}
                layout="vertical"
                onFinish={handleFinish}
                className="rounded-md border bg-gray-50 p-6"
            >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Form.Item
                        label={<span className="font-semibold">Title (English)*</span>}
                        name="titleEn"
                        rules={[{ required: true, message: "Please enter English title" }]}
                    >
                        <Input placeholder="Morning Shift" />
                    </Form.Item>

                    <Form.Item
                        label={<span className="font-semibold">Title (Arabic)*</span>}
                        name="titleAr"
                        rules={[{ required: true, message: "يرجى إدخال العنوان بالعربية" }]}
                    >
                        <Input
                            placeholder="وردية صباحية"
                            dir="rtl"
                        />
                    </Form.Item>

                    <Form.Item
                        label={<span className="font-semibold">Date Range*</span>}
                        name="dateRange"
                        rules={[{ required: true, message: "Please pick a date range" }]}
                    >
                        <DatePicker.RangePicker className="w-full" />
                    </Form.Item>

                    <Form.Item
                        label={<span className="font-semibold">Time Range*</span>}
                        name="timeRange"
                        rules={[{ required: true, message: "Please pick a time range" }]}
                    >
                        <TimePicker.RangePicker
                            format="HH:mm"
                            className="w-full"
                        />
                    </Form.Item>
                </div>

                <div className="mt-6 flex justify-end">
                    <Button
                        type="primary"
                        htmlType="submit"
                        className="bg-[#13476D]"
                    >
                        Add Shift
                    </Button>
                </div>
            </Form>
        </div>
    );
};

export default AddShift;
