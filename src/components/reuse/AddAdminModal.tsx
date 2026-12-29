import { Modal, Form, Input } from "antd";
import useAddAdmin from "../../hooks/employees/AddAdmin";
import Loader from "./Loader";
import { toast } from "react-toastify";

interface AddAdminModalProps {
    isVisible: boolean;
    onCancel: () => void;
    onSubmit: (values: { name: string; email: string; password: string }) => void;
}

const AddAdminModal: React.FC<AddAdminModalProps> = ({ isVisible, onCancel, onSubmit }) => {
    const { mutate, isPending } = useAddAdmin();
    const [form] = Form.useForm();

    const handleFinish = (values: any) => {
        mutate(values, {
            onSuccess: () => {
                toast.success("Admin added successfully", { position: "top-center" });
                form.resetFields();
                onCancel(); // Optionally close modal
            },
            onError: (error: any) => {
                toast.error("Failed to add admin", { position: "top-center" });
            },
        });
    };

    return (
        <Modal
            className="relative overflow-hidden"
            open={isVisible}
            onCancel={onCancel}
            footer={null}
            closable={false}
            centered
        >
            {isPending && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100/80 bg-opacity-50">
                    <Loader />
                </div>
            )}
            <div className="px-2 py-6 text-center">
                <h3 className="mb-4 text-lg font-semibold">Add New Admin</h3>
                <Form
                    layout="vertical"
                    form={form}
                    onFinish={handleFinish}
                >
                    <Form.Item
                        label="Name"
                        name="name"
                        rules={[{ required: true, message: "Please enter the name" }]}
                    >
                        <Input placeholder="Enter name" />
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: "Please enter the email" },
                            { type: "email", message: "Please enter a valid email" },
                        ]}
                    >
                        <Input placeholder="Enter email" />
                    </Form.Item>

                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[
                            { required: true, message: "Please enter the password" },
                            {
                                pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/,
                                message: "Password must be at least 6 characters and include letters and numbers",
                            },
                        ]}
                    >
                        <Input.Password placeholder="Enter password" />
                    </Form.Item>

                    <div className="mt-6 flex justify-center gap-4">
                        <button
                            type="button"
                            className="rounded-md border border-[#13476D] px-4 py-2 text-[#13476D]"
                            onClick={() => {
                                form.resetFields();
                                onCancel();
                            }}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-md bg-[#13476D] px-4 py-2 text-white"
                        >
                            Add Admin
                        </button>
                    </div>
                </Form>
            </div>
        </Modal>
    );
};

export default AddAdminModal;
