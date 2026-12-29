import { Modal, Input, Button, Form } from "antd";
import { AiOutlineClose } from "react-icons/ai";
import { useState } from "react";
import useAddDepartment from "../../hooks/departments/AddDepartment";

interface AddDepartmentModalProps {
    open: boolean;
    onClose: () => void;
    onAdded: () => void;
}

const AddDepartmentModal = ({ open, onClose, onAdded }: AddDepartmentModalProps) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const { mutateAsync } = useAddDepartment();

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            setLoading(true);

            await mutateAsync({
                name: {
                    en: values.nameEn,
                    ar: values.nameAr,
                },
            });

            onAdded();
            form.resetFields();
            onClose();
        } catch (error) {
            console.error("Failed to add department:", error);
        } finally {
            setLoading(false);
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
            <div className="p-4">
                <h2 className="text-lg font-semibold text-[#13476D] mb-4">Add Department</h2>
                <Form layout="vertical" form={form}>
                    <Form.Item
                        label="Department Name (English)"
                        name="nameEn"
                        rules={[{ required: true, message: "Please enter the English name" }]}
                    >
                        <Input placeholder="Enter department name in English" />
                    </Form.Item>

                    <Form.Item
                        label="Department Name (Arabic)"
                        name="nameAr"
                        rules={[{ required: true, message: "Please enter the Arabic name" }]}
                    >
                        <Input placeholder="Enter department name in Arabic" />
                    </Form.Item>

                    <div className="flex justify-end gap-4 mt-6">
                        <Button onClick={onClose} className="border-[#13476D] text-[#13476D]">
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

export default AddDepartmentModal;