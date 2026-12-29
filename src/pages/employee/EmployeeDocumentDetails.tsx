import { Button, Form, Modal, Upload, Card, Avatar, Badge, Divider } from "antd";
import { FaUser, FaBuilding, FaFileAlt, FaEye, FaTrash } from "react-icons/fa";
import { Link, useNavigate, useParams } from "react-router-dom";
import useFetchCurrentEmployee from "../../hooks/employees/GetEmployee";
import { useEffect, useRef, useState } from "react";
import useUpdateEmployee from "../../hooks/employees/UpdateEmployee";
import FilePicker from "../../components/reuse/FilePicker";
import { IoDocumentAttachOutline } from "react-icons/io5";
import type { UploadFile } from "antd/es/upload/interface";
import { IoMdTrash } from "react-icons/io";
import useDeleteAttachment from "../../hooks/attachments/deleteAttachment";
import Loader from "../../components/reuse/Loader";
import { toast } from "react-toastify";

const EmployeeDocumentDetails = () => {
    const navigate = useNavigate();
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [attachmentToDelete, setAttachmentToDelete] = useState<number | null>(null);
    const { id } = useParams();
    const { data: employeeData, isLoading: fetchEmployeeLoading } = useFetchCurrentEmployee(id!);
    const { mutate: updateEmployeeMutate, isPending: isUpdating } = useUpdateEmployee();
    const { mutate: DeleteAttachmentMutate, isPending: DeleteAttachmentLoading } = useDeleteAttachment();
    const [form] = Form.useForm();
    const initialAttachmentsRef = useRef<File[]>([]);
    const [attachments, setAttachments] = useState<File[]>([]);

    useEffect(() => {
        form.resetFields();
        setAttachments([]);
        initialAttachmentsRef.current = [];
    }, [employeeData]);

    const getChangedFields = (): { attachments?: File[] } => {
        const changes: { attachments?: File[] } = {};
        const initialAttachments = initialAttachmentsRef.current;

        if (attachments.length !== initialAttachments.length || attachments.some((file, index) => file.name !== initialAttachments[index]?.name)) {
            changes.attachments = attachments;
        }

        return changes;
    };

    const handleFormUpdate = () => {
        const changes = getChangedFields();
        if (!changes.attachments || changes.attachments.length === 0) {
            toast.error("There are no changes", { position: "top-center" });
            return;
        }

        updateEmployeeMutate(
            { id: id!, data: changes },
            {
                onSuccess: () => {
                    initialAttachmentsRef.current = [...attachments];
                },
            },
        );
    };

    const handleConfirmDelete = () => {
        if (attachmentToDelete !== null) {
            DeleteAttachmentMutate(attachmentToDelete, {
                onError: () => {
                    toast.error("Failed to delete document", { position: "top-center" });
                },
            });
            setIsModalVisible(false);
            setAttachmentToDelete(null);
        }
    };

    const fileList: UploadFile[] = (employeeData?.attachments || []).map((attachment: any, index: number) => ({
        uid: attachment.id || String(index),
        name: attachment.url.split("/").pop() || "Attachment",
        url: attachment.url,
    }));

    const navigationItems = [
        {
            key: "profile",
            icon: <FaUser />,
            label: "Profile",
            path: `/all-employees/employeeDetails/profile/${id}`,
        },
        {
            key: "jobInfo",
            icon: <FaBuilding />,
            label: "Job Information",
            path: `/all-employees/employeeDetails/jobInfo/${id}`,
        },
        {
            key: "documents",
            icon: <FaFileAlt />,
            label: "Documents",
            path: `/all-employees/employeeDetails/documents/${id}`,
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Delete Modal */}
            <Modal
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                footer={null}
                closable={false}
                centered
            >
                <div className="py-6 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                        <FaTrash className="h-6 w-6 text-red-600" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-gray-900">Delete Document</h3>
                    <p className="mt-2 text-gray-600">Are you sure you want to delete this document? This action cannot be undone.</p>
                    <div className="mt-6 flex justify-center gap-3">
                        <Button
                            size="large"
                            onClick={() => setIsModalVisible(false)}
                            className="rounded-lg border-gray-300 px-6 text-gray-700 hover:border-gray-400"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="primary"
                            danger
                            size="large"
                            loading={DeleteAttachmentLoading}
                            onClick={handleConfirmDelete}
                            className="rounded-lg px-6"
                        >
                            Delete Document
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* Header Section */}
            <div className="border-b border-gray-200 bg-white">
                <div className="mx-auto px-6 py-4">
                    <nav className="mb-4 flex items-center space-x-2 text-sm text-gray-500">
                        <span>Employee</span>
                        <span>/</span>
                        <span>#{id}</span>
                        <span>/</span>
                        <span className="font-medium text-gray-900">{fetchEmployeeLoading ? "Loading..." : employeeData?.name}</span>
                    </nav>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <Avatar
                                    size={64}
                                    src={employeeData?.imag}
                                    className="border-2 border-gray-200"
                                />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">{fetchEmployeeLoading ? "Loading..." : employeeData?.name}</h1>
                                <p className="text-gray-600">{fetchEmployeeLoading ? "Loading..." : employeeData?.email}</p>
                                <Badge
                                    status="success"
                                    text="Active"
                                    className="mt-1"
                                />
                            </div>
                        </div>

                        <div className="flex items-center space-x-3">
                            <Button
                                danger
                                icon={<FaTrash />}
                                className="hover:bg-red-50"
                            >
                                Delete
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="mx-auto px-6 py-8">
                <div className="grid grid-cols-12 gap-8">
                    {/* Sidebar Navigation */}
                    <div className="col-span-12 lg:col-span-3">
                        <Card className="shadow-sm">
                            <div className="space-y-2">
                                {navigationItems.map((item) => (
                                    <button
                                        key={item.key}
                                        onClick={() => navigate(item.path)}
                                        className={`flex w-full items-center rounded-lg px-4 py-3 text-left transition-all duration-200 ${
                                            window.location.pathname.includes(item.key)
                                                ? "border-l-4 border-blue-600 bg-blue-50 text-blue-700"
                                                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                                        }`}
                                        style={
                                            window.location.pathname.includes(item.key)
                                                ? {
                                                      backgroundColor: "#f0f6ff",
                                                      color: "#13476D",
                                                      borderLeftColor: "#13476D",
                                                  }
                                                : {}
                                        }
                                    >
                                        <span className="mr-3 text-lg">{item.icon}</span>
                                        <span className="font-medium">{item.label}</span>
                                    </button>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Documents Section */}
                    <div className="col-span-12 lg:col-span-9">
                        <Card
                            className="shadow-sm"
                            title={
                                <div className="flex items-center">
                                    <FaFileAlt className="mr-2 text-[#13476D]" />
                                    <span>Documents</span>
                                </div>
                            }
                        >
                            <div className="relative">
                                {(fetchEmployeeLoading || isUpdating || DeleteAttachmentLoading) && (
                                    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-white bg-opacity-90">
                                        <Loader />
                                    </div>
                                )}

                                <Form
                                    layout="vertical"
                                    form={form}
                                    onFinish={handleFormUpdate}
                                    className="space-y-6"
                                >
                                    {/* Existing Documents Section */}
                                    <div>
                                        <h3 className="mb-4 flex items-center text-lg font-semibold text-gray-900">
                                            <IoDocumentAttachOutline className="mr-2 text-[#13476D]" />
                                            Existing Documents
                                        </h3>

                                        {fileList.length > 0 ? (
                                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
                                                {fileList.map((file) => (
                                                    <div
                                                        key={file.uid}
                                                        className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md"
                                                    >
                                                        <div className="flex items-center justify-center rounded-lg bg-gray-50 p-6">
                                                            <IoDocumentAttachOutline className="h-12 w-12 text-gray-400" />
                                                        </div>

                                                        <div className="mt-3">
                                                            <p className="truncate text-sm font-medium text-gray-900">{file.name}</p>
                                                        </div>

                                                        <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black bg-opacity-60 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                                                            <div className="flex space-x-3">
                                                                <Link
                                                                    to={file.url!}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="rounded-full bg-white p-2 text-gray-700 transition-colors hover:bg-gray-100"
                                                                >
                                                                    <FaEye className="h-4 w-4" />
                                                                </Link>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => {
                                                                        setIsModalVisible(true);
                                                                        setAttachmentToDelete(Number(file.uid));
                                                                    }}
                                                                    className="rounded-full bg-white p-2 text-red-600 transition-colors hover:bg-red-50"
                                                                >
                                                                    <IoMdTrash className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
                                                <IoDocumentAttachOutline className="mx-auto h-12 w-12 text-gray-400" />
                                                <p className="mt-2 text-sm text-gray-500">No documents uploaded yet</p>
                                            </div>
                                        )}
                                    </div>

                                    <Divider />

                                    {/* Upload New Documents Section */}
                                    <div>
                                        <h3 className="mb-4 flex items-center text-lg font-semibold text-gray-900">
                                            <FaFileAlt className="mr-2 text-[#13476D]" />
                                            Upload New Documents
                                        </h3>

                                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
                                            <FilePicker
                                                onFilesChange={setAttachments}
                                                multiple
                                            />
                                        </div>
                                    </div>

                                    <Divider />

                                    <div className="flex justify-end space-x-3">
                                        <Button
                                            size="large"
                                            onClick={() => navigate(-1)}
                                            className="rounded-lg border-gray-300 px-6 text-gray-700 hover:border-gray-400"
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            type="primary"
                                            htmlType="submit"
                                            size="large"
                                            disabled={fetchEmployeeLoading || isUpdating || DeleteAttachmentLoading}
                                            className="rounded-lg px-6"
                                            style={{
                                                backgroundColor: "#13476D",
                                                borderColor: "#13476D",
                                            }}
                                        >
                                            {isUpdating ? "Updating..." : "Update Documents"}
                                        </Button>
                                    </div>
                                </Form>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeDocumentDetails;
