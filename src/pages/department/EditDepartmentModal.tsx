import { Modal, Input, Button, Form } from "antd";
import { AiOutlineClose } from "react-icons/ai";
import { useState } from "react";
import useUpdateDepartment from "../../hooks/departments/UpdateDepartment";

interface EditDepartmentModalProps {
    departmentID: number;
    open: boolean;
    onClose: () => void;
    onAdded: () => void;
}

const EditDepartmentModal = ({ open, departmentID, onClose, onAdded }: EditDepartmentModalProps) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const { mutate } = useUpdateDepartment();

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            setLoading(true);

            mutate({
                name: {
                    en: values.nameEn,
                    ar: values.nameAr,
                },
                id: departmentID,
            });

            onAdded();
            form.resetFields();
            onClose();
        } catch (error) {
            console.error("Failed to update department:", error);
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
                <h2 className="mb-4 text-lg font-semibold text-[#13476D]">Edit Department</h2>
                <Form
                    layout="vertical"
                    form={form}
                >
                    <Form.Item
                        label="New Department Name (English)"
                        name="nameEn"
                        rules={[{ required: true, message: "Please enter the English name" }]}
                    >
                        <Input placeholder="Enter department name in English" />
                    </Form.Item>

                    <Form.Item
                        label="New Department Name (Arabic)"
                        name="nameAr"
                        rules={[{ required: true, message: "Please enter the Arabic name" }]}
                    >
                        <Input placeholder="Enter department name in Arabic" />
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
                            update
                        </Button>
                    </div>
                </Form>
            </div>
        </Modal>
    );
};

export default EditDepartmentModal;
