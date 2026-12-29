import { Modal, Input, Button, Form, Upload, message } from "antd";
import { AiOutlineClose } from "react-icons/ai";
import { UploadOutlined } from "@ant-design/icons";
import { useState } from "react";
import useAddEvent from "../../hooks/events/AddEvent";
import Loader from "../../components/reuse/Loader";
import { toast } from "react-toastify";

interface AddEventModalProps {
    open: boolean;
    onClose: () => void;
    onAdded: () => void;
}

const AddEventModal = ({ open, onClose, onAdded }: AddEventModalProps) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [backgroundFile, setBackgroundFile] = useState<File | null>(null);
    const { mutateAsync, isPending, isError, error } = useAddEvent();

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            if (!backgroundFile) {
                toast.error("Please upload a background image.", { position: "top-center" });
                return;
            }

            setLoading(true);

            await mutateAsync({
                title: {
                    en: values.titleEn,
                    ar: values.titleAr,
                },
                text: {
                    en: "Static English Text",
                    ar: "نص ثابت بالعربية",
                },
                btn_title: {
                    en: "Read More",
                    ar: "اقرأ المزيد",
                },
                btn_url: "https://example.com",
                btn_active: 1,
                background: backgroundFile,
                icon: new File([""], "icon.png"),
            });
            toast.success("Event added successfully", { position: "top-center" });
            onAdded();
            form.resetFields();
            setBackgroundFile(null);
            onClose();
        } catch (error) {
            toast.error("Failed to add event", { position: "top-center" });
            console.error("Failed to add event:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (info: any) => {
        if (info.file.status === "removed") {
            setBackgroundFile(null);
        } else if (info.file.originFileObj) {
            setBackgroundFile(info.file.originFileObj);
        }
    };

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            closeIcon={<AiOutlineClose />}
            className="rounded-xl"
            style={{ backdropFilter: "blur(5px)" }}
        >
            <div className="relative p-4">
                {isPending && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-gray-100/80 bg-opacity-50">
                        <Loader />
                    </div>
                )}
                <h2 className="mb-4 text-lg font-semibold text-[#13476D]">Add Event</h2>
                <Form
                    layout="vertical"
                    form={form}
                >
                    <Form.Item
                        label="Title (English)"
                        name="titleEn"
                        rules={[{ required: true, message: "Please enter the English title" }]}
                    >
                        <Input placeholder="Enter title in English" />
                    </Form.Item>

                    <Form.Item
                        label="Title (Arabic)"
                        name="titleAr"
                        rules={[{ required: true, message: "Please enter the Arabic title" }]}
                    >
                        <Input placeholder="Enter title in Arabic" />
                    </Form.Item>

                    <Form.Item
                        label="Background Image"
                        required
                    >
                        <Upload
                            accept="image/*"
                            beforeUpload={(file) => {
                                setBackgroundFile(file);
                                return false;
                            }}
                            maxCount={1}
                            onRemove={() => setBackgroundFile(null)}
                        >
                            <Button icon={<UploadOutlined />}>Select Image</Button>
                        </Upload>
                    </Form.Item>

                    <div className="mt-6 flex justify-end gap-4">
                        <Button
                            onClick={onClose}
                            className="border-[#13476D] text-[#13476D]"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="primary"
                            className="bg-[#13476D] text-white"
                            loading={loading}
                            onClick={handleSubmit}
                        >
                            Add
                        </Button>
                    </div>
                </Form>
            </div>
        </Modal>
    );
};

export default AddEventModal;
