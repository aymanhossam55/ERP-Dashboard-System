import { useNavigate, useParams } from "react-router-dom";
import { Form, Input, Upload, Button, Card, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import useAddQuote from "../../hooks/projects/AddQuote";
import { toast } from "react-toastify";

const AddQuote = () => {
    const { id } = useParams();
    const projectId = Number(id);
    const { mutate: addQuote } = useAddQuote(projectId);
    const [form] = Form.useForm();
    const navigate = useNavigate();

    const handleSubmit = (values: any) => {
        const fileItem = values.fileList?.[0];
        if (!fileItem || !fileItem.originFileObj) {
            toast.error("Please upload a PDF file.", { position: "top-center" });
            return;
        }

        const file = fileItem.originFileObj;

        addQuote(
            {
                project_id: projectId,
                name: values.name,
                file,
            },
            {
                onSuccess: () => {
                    toast.success("Quote uploaded successfully", { position: "top-center" });
                    form.resetFields();
                    navigate("/projects");
                },
                onError: () => {
                    toast.error("Failed to upload quote", { position: "top-center" });
                },
            },
        );
    };

    return (
        <Card
            title="Add Quote"
            className="mt-6 shadow-md"
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                initialValues={{ name: "" }}
            >
                <Form.Item
                    label="Quote Name"
                    name="name"
                    rules={[{ required: true, message: "Please enter quote name" }]}
                >
                    <Input placeholder="e.g., عرض سعر لمشروع يوليو" />
                </Form.Item>

                <Form.Item
                    label="Upload PDF"
                    name="fileList"
                    valuePropName="fileList"
                    getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
                    rules={[{ required: true, message: "Please upload a quote file" }]}
                >
                    <Upload
                        beforeUpload={() => false}
                        accept=".pdf"
                        maxCount={1}
                    >
                        <Button icon={<UploadOutlined />}>Choose PDF</Button>
                    </Upload>
                </Form.Item>

                <Form.Item>
                    <Button
                        type="primary"
                        htmlType="submit"
                        style={{ backgroundColor: "#13476D", borderColor: "#13476D" }}
                        className="w-full"
                    >
                        Submit Quote
                    </Button>
                </Form.Item>
            </Form>
        </Card>
    );
};

export default AddQuote;
