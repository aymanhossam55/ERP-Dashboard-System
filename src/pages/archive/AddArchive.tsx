import { Button, Form, Input, Select, Card, Row, Col } from "antd";
import { FolderOpenOutlined, BankOutlined, PaperClipOutlined } from "@ant-design/icons";
import { useForm } from "antd/es/form/Form";
import { useState } from "react";
import FilePicker from "../../components/reuse/FilePicker";
import useFetchDepartments from "../../hooks/departments/AllDepartment";
import useCreateArchive from "../../hooks/Archive/addArchive";
import Loader from "../../components/reuse/Loader";
import { useNavigate } from "react-router-dom";

const AddArchive = () => {
    const [form] = useForm();
    const [archiveFile, setArchiveFile] = useState<File | null>(null);
    const { data: DepartmentsData } = useFetchDepartments();
    const { mutate: createArchive, isPending: ArchiveAddLoadingState } = useCreateArchive();
    const navigate = useNavigate();

    const handleCreateArchive = (values: any) => {
        const payload = {
            name: values.name,
            department: values.department,
            classification: values.classification,
            attachment: archiveFile,
        };

        createArchive(payload, {
            onSuccess: () => {
                form.resetFields();
                setArchiveFile(null);
                navigate("/archive");
            },
        });
    };

    const getClassificationColor = (classification: string) => {
        switch (classification) {
            case "public":
                return "text-green-600 bg-green-100";
            case "secret":
                return "text-orange-600 bg-orange-100";
            case "top_secret":
                return "text-red-600 bg-red-100";
            default:
                return "text-gray-600 bg-gray-100";
        }
    };

    return (
        <div className="min-h-screen p-6">
            <div className="mx-auto">
                {/* Header Section */}
                <div className="mb-8 text-center">
                    <h1 className="mb-2 text-3xl font-bold text-gray-800">Add New Archive</h1>
                    <p className="text-gray-600">Create a new archive entry by filling out the details below</p>
                </div>

                <Card
                    className="relative overflow-hidden rounded-2xl border-0 shadow-2xl"
                    bodyStyle={{ padding: 0 }}
                >
                    {/* Loading Overlay */}
                    {ArchiveAddLoadingState && (
                        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/90 backdrop-blur-sm">
                            <Loader />
                        </div>
                    )}

                    {/* Form Container */}
                    <div className="bg-white p-8">
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={handleCreateArchive}
                            className="space-y-6"
                        >
                            {/* Archive Information Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <FolderOpenOutlined className="text-blue-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Archive Information</h3>
                                </div>

                                <Row gutter={24}>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            name="name"
                                            label={<span className="font-medium text-gray-700">Archive Name</span>}
                                            rules={[{ required: true, message: "Please enter the archive name" }]}
                                        >
                                            <Input
                                                placeholder="Enter descriptive archive name"
                                                size="large"
                                                className="rounded-lg"
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            name="department"
                                            label={<span className="font-medium text-gray-700">Department</span>}
                                            rules={[{ required: true, message: "Please select a department" }]}
                                        >
                                            <Select
                                                placeholder="Select department"
                                                size="large"
                                                className="rounded-lg"
                                                showSearch
                                                optionFilterProp="children"
                                            >
                                                {DepartmentsData?.map((department) => (
                                                    <Select.Option
                                                        key={department.id}
                                                        value={department.name.en}
                                                    >
                                                        <div className="flex items-center gap-2">
                                                            <BankOutlined className="text-gray-500" />
                                                            {department.name.en}
                                                        </div>
                                                    </Select.Option>
                                                ))}
                                            </Select>
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </div>

                            {/* Security Classification Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    {/* <ShieldOutlined className="text-orange-600" /> */}
                                    <h3 className="text-lg font-semibold text-gray-800">Security Classification</h3>
                                </div>

                                <Form.Item
                                    name="classification"
                                    label={<span className="font-medium text-gray-700">Classification Level</span>}
                                    rules={[{ required: true, message: "Please select classification level" }]}
                                    extra="Choose the appropriate security classification for this archive"
                                >
                                    <Select
                                        placeholder="Select classification level"
                                        size="large"
                                        className="rounded-lg"
                                    >
                                        <Select.Option value="public">
                                            <div className="flex items-center gap-3">
                                                <div className={`h-3 w-3 rounded-full ${getClassificationColor("public").split(" ")[1]}`}></div>
                                                <span className="font-medium">Public</span>
                                                <span className="text-sm text-gray-500">- Accessible to everyone</span>
                                            </div>
                                        </Select.Option>
                                        <Select.Option value="secret">
                                            <div className="flex items-center gap-3">
                                                <div className={`h-3 w-3 rounded-full ${getClassificationColor("secret").split(" ")[1]}`}></div>
                                                <span className="font-medium">Secret</span>
                                                <span className="text-sm text-gray-500">- Restricted access</span>
                                            </div>
                                        </Select.Option>
                                        <Select.Option value="top_secret">
                                            <div className="flex items-center gap-3">
                                                <div className={`h-3 w-3 rounded-full ${getClassificationColor("top_secret").split(" ")[1]}`}></div>
                                                <span className="font-medium">Top Secret</span>
                                                <span className="text-sm text-gray-500">- Highly restricted</span>
                                            </div>
                                        </Select.Option>
                                    </Select>
                                </Form.Item>
                            </div>

                            {/* File Upload Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <PaperClipOutlined className="text-purple-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Archive File</h3>
                                </div>

                                <Form.Item
                                    name="file"
                                    label={<span className="font-medium text-gray-700">Upload Archive File</span>}
                                    valuePropName="file"
                                    getValueFromEvent={(files: File[]) => files[0]}
                                    rules={[{ required: true, message: "Please upload the archive file" }]}
                                    extra="Upload the document or file you want to archive"
                                >
                                    <div className="rounded-xl border-2 border-dashed border-gray-200 p-4 transition-all duration-200 hover:border-purple-400 hover:bg-purple-50">
                                        <FilePicker
                                            multiple={false}
                                            onFilesChange={(files) => {
                                                form.setFieldsValue({ file: files[0] });
                                                setArchiveFile(files[0] ?? null);
                                            }}
                                        />
                                    </div>
                                </Form.Item>

                                {/* Display selected file */}
                                {archiveFile && (
                                    <div className="mt-4 rounded-xl bg-gray-50 p-4">
                                        <div className="mb-2 flex items-center gap-2">
                                            <PaperClipOutlined className="text-gray-600" />
                                            <span className="font-medium text-gray-700">Selected Archive File:</span>
                                        </div>
                                        <div className="flex items-center gap-3 rounded-lg border border-gray-100 bg-white p-3 shadow-sm">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
                                                <FolderOpenOutlined className="text-purple-600" />
                                            </div>
                                            <div className="flex-1">
                                                <span className="block font-medium text-gray-800">{archiveFile.name}</span>
                                                <div className="mt-1 flex items-center gap-4 text-sm text-gray-500">
                                                    <span>{(archiveFile.size / 1024 / 1024).toFixed(2)} MB</span>
                                                    <span>•</span>
                                                    <span>{archiveFile.type || "Unknown type"}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Submit Button */}
                            <div className="pt-6">
                                <Form.Item className="mb-0">
                                    <Button
                                        htmlType="submit"
                                        type="primary"
                                        size="large"
                                        className="h-12 w-full transform rounded-xl border-0 bg-[#0F3C5B] font-semibold text-white shadow-lg transition-all duration-200 hover:bg-[#13476D]"
                                    >
                                        Create Archive Entry
                                    </Button>
                                </Form.Item>
                            </div>
                        </Form>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default AddArchive;
