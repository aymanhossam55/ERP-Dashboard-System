import { useNavigate, useParams } from "react-router-dom";
import useAddInvoice from "../../hooks/projects/AddInvoice";
import { Form, Input, InputNumber, DatePicker, Select, Button, Card, message } from "antd";
import { toast } from "react-toastify";

const AddInvoice = () => {
    const { id } = useParams();
    const projectId = Number(id);
    const { mutate: addInvoice } = useAddInvoice(projectId);

    const navigate = useNavigate();

    const [form] = Form.useForm();

    const handleSubmit = (values: any) => {
        const total = values.price + values.vat;

        addInvoice(
            {
                ...values,
                total,
                project_id: projectId,
                due_date: values.due_date.format("YYYY-MM-DD"),
            },
            {
                onSuccess: () => {
                    toast.success("Invoice added successfully", { position: "top-center" });
                    form.resetFields();
                    navigate("/projects");
                },
                onError: () => {
                    toast.error("Failed to add invoice", { position: "top-center" });
                },
            },
        );
    };

    return (
        <Card
            title="Add Invoice"
            className="mt-6 shadow-md"
        >
            <Form
                layout="vertical"
                form={form}
                onFinish={handleSubmit}
                initialValues={{ quantity: 1, status: "pending" }}
            >
                <Form.Item
                    label="Invoice Name"
                    name="name"
                    rules={[{ required: true, message: "Please enter invoice name" }]}
                >
                    <Input placeholder="e.g., فاتوره شهر يوليو" />
                </Form.Item>

                <Form.Item
                    label="Quantity"
                    name="quantity"
                    rules={[{ required: true }]}
                >
                    <InputNumber
                        min={1}
                        className="w-full"
                    />
                </Form.Item>

                <Form.Item
                    label="Price"
                    name="price"
                    rules={[{ required: true }]}
                >
                    <InputNumber
                        min={0}
                        className="w-full"
                    />
                </Form.Item>

                <Form.Item
                    label="VAT"
                    name="vat"
                    rules={[{ required: true }]}
                >
                    <InputNumber
                        min={0}
                        className="w-full"
                    />
                </Form.Item>

                <Form.Item
                    label="Due Date"
                    name="due_date"
                    rules={[{ required: true, message: "Please select due date" }]}
                >
                    <DatePicker
                        className="w-full"
                        format="YYYY-MM-DD"
                    />
                </Form.Item>

                <Form.Item>
                    <Button
                        type="primary"
                        htmlType="submit"
                        style={{ backgroundColor: "#13476D", borderColor: "#13476D" }}
                        className="w-full"
                    >
                        Submit Invoice
                    </Button>
                </Form.Item>
            </Form>
        </Card>
    );
};

export default AddInvoice;
