import { useEffect } from "react";
import { Modal, Input, Button, Form, Select } from "antd";
import { AiOutlineClose } from "react-icons/ai";
import Loader from "../../components/reuse/Loader";
import useUpdateRole from "../../hooks/roles/UpdateRole";
import useShowRole from "../../hooks/roles/useShowRole";
import { toast } from "react-toastify";

interface UpdateRoleModalProps {
    open: boolean;
    onClose: () => void;
    onAdded: () => void;
    roleId: number | null;
}

const UpdateRoleModal = ({ open, onClose, onAdded, roleId }: UpdateRoleModalProps) => {
    const [form] = Form.useForm();
    const { data, isLoading } = useShowRole(roleId);
    const { mutate, isPending } = useUpdateRole();

    // Reset form when modal is closed
    useEffect(() => {
        if (!open) return;

        form.resetFields(); // Safe to reset when modal is just opened
    }, [open, form]);

    // Set form values after data loads and modal is open
    useEffect(() => {
        if (data && open) {
            form.setFieldsValue({
                name: data.data.name,
                guard_name: data.data.guard_name,
            });
        }
    }, [data, open, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            mutate(
                {
                    id: roleId!,
                    name: values.name,
                    guard_name: values.guard_name,
                },
                {
                    onSuccess: () => {
                        form.resetFields();
                        onClose();
                        onAdded();
                    },
                    onError: (err: any) => {
                        toast.error(err?.response?.data?.message || "Failed to update role", {
                            position: "top-center",
                        });
                    },
                },
            );
        } catch (error) {
            console.log(error);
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
                {(isPending || isLoading) && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100/80">
                        <Loader />
                    </div>
                )}

                <h2 className="mb-4 text-lg font-semibold text-[#13476D]">Update Role</h2>

                {open && (
                    <Form
                        layout="vertical"
                        form={form}
                    >
                        <Form.Item
                            label="Role Name (English)"
                            name="name"
                            rules={[{ required: true, message: "Please add the role name" }]}
                        >
                            <Input placeholder="Enter Role name in English" />
                        </Form.Item>

                        <Form.Item
                            label="Guard Name"
                            name="guard_name"
                            rules={[{ required: true, message: "Please select the guard name" }]}
                        >
                            <Select placeholder="Select Guard Name">
                                <Select.Option
                                    value=""
                                    disabled
                                >
                                    <span className="font-light text-gray-400">Select Guard name</span>
                                </Select.Option>
                                <Select.Option value="employee">Employee</Select.Option>
                                <Select.Option value="admin">Admin</Select.Option>
                            </Select>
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
                                loading={isPending}
                                onClick={handleSubmit}
                            >
                                Update
                            </Button>
                        </div>
                    </Form>
                )}
            </div>
        </Modal>
    );
};

export default UpdateRoleModal;
