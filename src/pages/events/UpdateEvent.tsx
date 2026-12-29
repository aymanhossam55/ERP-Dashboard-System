import React, { useEffect, useState } from "react";
import { Modal, Form, Input, Button, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import useUpdateEvent from "../../hooks/events/UpdateEvent";
import Loader from "../../components/reuse/Loader";
import { toast } from "react-toastify";

interface UpdateEventProps {
    open: boolean;
    onClose: () => void;
    event: any | null;
    onUpdated: () => void;
}

const UpdateEvent: React.FC<UpdateEventProps> = ({ open, onClose, event, onUpdated }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [backgroundFile, setBackgroundFile] = useState<File | null>(null);
    const [backgroundFileList, setBackgroundFileList] = useState<any[]>([]);

    const { mutateAsync, isPending, isError } = useUpdateEvent();

    useEffect(() => {
        if (event) {
            form.setFieldsValue({
                titleEn: event.title?.en || "",
                titleAr: event.title?.ar || "",
            });

            if (event.background) {
                setBackgroundFileList([
                    {
                        uid: "-1",
                        name: "background.jpg",
                        status: "done",
                        url: event.background,
                    },
                ]);
            } else {
                setBackgroundFileList([]);
            }
        }
    }, [event, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            setLoading(true);

            await mutateAsync({
                id: event.id,
                data: {
                    title: {
                        en: values.titleEn,
                        ar: values.titleAr,
                    },
                    background: backgroundFile ?? undefined,
                },
            });
            toast.success("Event updated successfully", { position: "top-center" });
            onUpdated();
        } catch (error) {
            toast.error("Failed to update event", { position: "top-center" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            title="Update Event"
            centered
            destroyOnClose
        >
            {isPending && (
                <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-gray-100/80 bg-opacity-50">
                    <Loader />
                </div>
            )}

            <Form
                layout="vertical"
                form={form}
            >
                <Form.Item
                    label="Title (English)"
                    name="titleEn"
                    rules={[{ required: true, message: "Please enter the English title" }]}
                >
                    <Input placeholder="Enter English title" />
                </Form.Item>

                <Form.Item
                    label="Title (Arabic)"
                    name="titleAr"
                    rules={[{ required: true, message: "Please enter the Arabic title" }]}
                >
                    <Input placeholder="Enter Arabic title" />
                </Form.Item>

                <Form.Item label="Background Image">
                    <Upload
                        accept="image/*"
                        beforeUpload={() => false}
                        fileList={backgroundFileList}
                        onChange={(info) => {
                            const fileList = info.fileList.slice(-1);
                            setBackgroundFileList(fileList);

                            const latestFile = fileList[0];
                            if (latestFile && latestFile.originFileObj) {
                                setBackgroundFile(latestFile.originFileObj);
                            } else {
                                setBackgroundFile(null);
                            }
                        }}
                        onRemove={() => {
                            setBackgroundFile(null);
                            setBackgroundFileList([]);
                        }}
                        listType="picture"
                        maxCount={1}
                    >
                        <Button icon={<UploadOutlined />}>Upload Background</Button>
                    </Upload>
                </Form.Item>

                <Button
                    type="primary"
                    className="mt-4 bg-[#13476D] text-white"
                    loading={loading}
                    onClick={handleSubmit}
                    block
                >
                    Update
                </Button>
            </Form>
        </Modal>
    );
};

export default UpdateEvent;
