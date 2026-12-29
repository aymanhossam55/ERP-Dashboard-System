import { Modal, Input, Button, Form, Select } from "antd";
import { AiOutlineClose } from "react-icons/ai";
import { toast } from "react-toastify";
import useAddRole from "../../hooks/roles/useAddRole";
import Loader from "../../components/reuse/Loader";

interface AddDepartmentModalProps {
    open: boolean;
    onClose: () => void;
    onAdded: () => void;
}

const AddRoleModal = ({ open, onClose, onAdded }: AddDepartmentModalProps) => {
    const [form] = Form.useForm();

    const { mutate, isPending, isError, error } = useAddRole();

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            mutate(
                {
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
                        toast.error(err?.response?.data?.message || "Failed to add role");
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
            <div className="realtive p-4">
                {isPending && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100/80 bg-opacity-50">
                        <Loader />
                    </div>
                )}

                <h2 className="mb-4 text-lg font-semibold text-[#13476D]">Add Role</h2>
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
                        initialValue=""
                        rules={[{ required: true, message: "Please select the guard name" }]}
                    >
                        <Select placeholder="Select Guard Name">
                            <Select.Option
                                label="Select Guard Name"
                                disabled
                                value=""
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
                            Add
                        </Button>
                    </div>
                </Form>
            </div>
        </Modal>
    );
};

export default AddRoleModal;
