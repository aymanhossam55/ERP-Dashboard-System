import React, { useEffect } from "react";
import { Form, Input, Button, DatePicker, TimePicker, Typography, message } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import Loader from "../../components/reuse/Loader";
import useFetchShift from "../../hooks/shifts/showShift";
import useUpdateShift from "../../hooks/shifts/updateShift";
import { toast } from "react-toastify";

const { Title } = Typography;

const UpdateShift: React.FC = () => {
    /* route param ----------------------------------------------------------- */
    const { id } = useParams<{ id: string }>();
    const [form] = Form.useForm();
    const navigate = useNavigate();

    /* queries ---------------------------------------------------------------- */
    const { data: shift, isLoading } = useFetchShift(id!);
    const { mutate: updateShift, isPending: isSaving } = useUpdateShift(id!);

    /* populate form ---------------------------------------------------------- */
    useEffect(() => {
        if (!shift) return;
        form.setFieldsValue({
            titleEn: shift.title.en,
            titleAr: shift.title.ar,
            dateRange: [dayjs(shift.date_from), dayjs(shift.date_to)],
            timeRange: [dayjs(shift.time_from, "HH:mm"), dayjs(shift.time_to, "HH:mm")],
        });
    }, [shift, form]);

    /* helper – build a COMPLETE payload ------------------------------------- */
    const buildPayload = (values: any) => ({
        title: {
            en: values.titleEn.trim(),
            ar: values.titleAr.trim(),
        },
        date_from: dayjs(values.dateRange?.[0]).format("YYYY-MM-DD"),
        date_to: dayjs(values.dateRange?.[1]).format("YYYY-MM-DD"),
        time_from: dayjs(values.timeRange?.[0]).format("HH:mm"),
        time_to: dayjs(values.timeRange?.[1]).format("HH:mm"),
    });

    /* submit ----------------------------------------------------------------- */
    const handleFinish = (values: any) => {
        const payload = buildPayload(values);
        updateShift(payload, {
            onSuccess: () => {
                toast.success("Shift updated successfully", { position: "top-center" });
                navigate("/all-shifts");
            },
        });
    };

    /* render ----------------------------------------------------------------- */
    if (isLoading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader />
            </div>
        );
    }

    return (
        <div className="relative rounded-md bg-white p-6 shadow">
            {/* header */}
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
                    Update Shift
                </Title>
            </div>

            {/* saving overlay */}
            {isSaving && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100/80">
                    <Loader />
                </div>
            )}

            {/* form */}
            <Form
                form={form}
                layout="vertical"
                onFinish={handleFinish}
                className="rounded-md border bg-gray-50 p-6"
            >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Form.Item
                        label={<span className="font-semibold">Title (English)*</span>}
                        name="titleEn"
                        rules={[{ required: true, message: "Please enter English title" }]}
                    >
                        <Input placeholder="Morning Shift" />
                    </Form.Item>

                    <Form.Item
                        label={<span className="font-semibold">Title (Arabic)*</span>}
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
                        label={<span className="font-semibold">Time Range*</span>}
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
                        Save Changes
                    </Button>
                </div>
            </Form>
        </div>
    );
};

export default UpdateShift;
