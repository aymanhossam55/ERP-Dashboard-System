import { useState } from "react";
import { Card, Descriptions, List, Typography, Divider, Tag, Spin, Modal, message, Button } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import useProjectDetails from "../../hooks/projects/ProjectDetails";
import useDeleteQuote from "../../hooks/projects/DeleteQuote";
import useDeleteInvoice from "../../hooks/projects/DeleteInvoice";
import { IoIosWarning } from "react-icons/io";
import { toast } from "react-toastify";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";

const { Link } = Typography;

const ProjectDetails = () => {
    const { id } = useParams();
    const projectId = Number(id);
    const { data, isLoading } = useProjectDetails(projectId);
    const { mutate: deleteQuote } = useDeleteQuote(projectId);
    const { mutate: deleteInvoice } = useDeleteInvoice(projectId);

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [quoteToDelete, setQuoteToDelete] = useState<number | null>(null);
    const [invoiceToDelete, setInvoiceToDelete] = useState<number | null>(null);
    const navigate = useNavigate();

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canViewInvoices: EmployeePermissions("view_invoice"),
    };

    const showDeleteConfirm = (id: number, type: "quote" | "invoice") => {
        if (type === "quote") {
            setQuoteToDelete(id);
        } else {
            setInvoiceToDelete(id);
        }
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (quoteToDelete !== null) {
            deleteQuote(quoteToDelete, {
                onSuccess: () => toast.success("Quote deleted successfully", { position: "top-center" }),
                onError: () => toast.error("Failed to delete quote", { position: "top-center" }),
            });
            setQuoteToDelete(null);
        }

        if (invoiceToDelete !== null) {
            deleteInvoice(invoiceToDelete, {
                onSuccess: () => toast.success("Invoice deleted successfully", { position: "top-center" }),
                onError: () => toast.error("Failed to delete invoice", { position: "top-center" }),
            });
            setInvoiceToDelete(null);
        }

        setIsModalVisible(false);
    };

    const handleCancelDelete = () => {
        setQuoteToDelete(null);
        setInvoiceToDelete(null);
        setIsModalVisible(false);
    };

    if (isLoading || !data) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <div className="text-center">
                    <Spin size="large" />
                    <p className="mt-4 text-lg text-gray-600">Loading project details...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Delete Confirmation Modal */}
            <Modal
                open={isModalVisible}
                onCancel={handleCancelDelete}
                footer={null}
                closable={false}
                centered
                className="delete-modal"
            >
                <div className="px-6 py-8 text-center">
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
                        <ExclamationCircleOutlined className="text-3xl text-amber-600" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold text-gray-900">Delete Confirmation</h3>
                    <p className="mb-8 text-gray-600">
                        Are you sure you want to delete this {quoteToDelete ? "quote" : "invoice"}? This action cannot be undone.
                    </p>
                    <div className="flex justify-center gap-4">
                        <button
                            className="rounded-lg border border-gray-300 px-6 py-2.5 font-medium text-gray-700 transition-colors duration-200 hover:bg-gray-50"
                            onClick={handleCancelDelete}
                        >
                            Cancel
                        </button>
                        <button
                            className="rounded-lg bg-red-600 px-6 py-2.5 font-medium text-white transition-colors duration-200 hover:bg-red-700"
                            onClick={handleConfirmDelete}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Header */}
            <div className="border-b border-gray-200 bg-white shadow-sm">
                <div className="mx-auto px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Project Details</h1>
                            <p className="mt-1 text-gray-600">Manage and view project information</p>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-500">Project ID:</span>
                            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">#{data.id}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto px-6 py-8">
                {/* Project Overview */}
                <div className="mb-8 rounded-xl border border-gray-200 bg-white shadow-sm">
                    <div className="border-b border-gray-200 px-6 py-4">
                        <h2 className="flex items-center text-lg font-semibold text-gray-900">
                            <div className="mr-3 h-2 w-2 rounded-full bg-blue-500"></div>
                            {data.name}
                        </h2>
                    </div>
                    <div className="p-6">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <span className="w-24 text-sm font-medium text-gray-500">Client:</span>
                                    <span className="font-medium text-gray-900">{data.client?.name || "N/A"}</span>
                                </div>
                                <div className="flex items-start">
                                    <span className="w-24 text-sm font-medium text-gray-500">Status:</span>
                                    <Tag
                                        color="blue"
                                        className="rounded-full px-3 py-1"
                                    >
                                        {data.status}
                                    </Tag>
                                </div>
                                <div className="flex items-start">
                                    <span className="w-24 text-sm font-medium text-gray-500">Start Date:</span>
                                    <span className="text-gray-900">{data.start_date}</span>
                                </div>
                                <div className="flex items-start">
                                    <span className="w-24 text-sm font-medium text-gray-500">Deadline:</span>
                                    <span className="text-gray-900">{data.deadline}</span>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <span className="w-24 text-sm font-medium text-gray-500">Departments:</span>
                                    <div className="flex flex-wrap gap-2">
                                        {data.departments.map((dept, i) => (
                                            <Tag
                                                key={i}
                                                className="rounded-full border-green-200 bg-green-100 px-3 py-1 text-green-800"
                                            >
                                                {dept}
                                            </Tag>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <span className="w-24 text-sm font-medium text-gray-500">Employees:</span>
                                    <div className="flex flex-wrap gap-2">
                                        {data.employees.map((emp) => (
                                            <Tag
                                                key={emp.id}
                                                className="rounded-full border-purple-200 bg-purple-100 px-3 py-1 text-purple-800"
                                            >
                                                {emp.name}
                                            </Tag>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {(data.details || data.notes) && (
                            <div className="mt-6 border-t border-gray-200 pt-6">
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    {data.details && (
                                        <div>
                                            <h4 className="mb-2 text-sm font-medium text-gray-500">Details:</h4>
                                            <p className="rounded-lg bg-gray-50 p-4 text-gray-900">{data.details}</p>
                                        </div>
                                    )}
                                    {data.notes && (
                                        <div>
                                            <h4 className="mb-2 text-sm font-medium text-gray-500">Notes:</h4>
                                            <p className="rounded-lg bg-gray-50 p-4 text-gray-900">{data.notes}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {data.files.length > 0 && (
                            <div className="mt-6 border-t border-gray-200 pt-6">
                                <h4 className="mb-4 text-sm font-medium text-gray-500">Project Files:</h4>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                                    {data.files.map((fileUrl, index) => (
                                        <div
                                            key={index}
                                            className="rounded-lg bg-gray-50 p-3 transition-colors hover:bg-gray-100"
                                        >
                                            <Link
                                                href={fileUrl}
                                                target="_blank"
                                                className="flex items-center text-blue-600 hover:text-blue-800"
                                            >
                                                <svg
                                                    className="mr-2 h-4 w-4"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                                                </svg>
                                                File {index + 1}
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Three Column Layout for Quotes, Invoices, and Tasks */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Quotes Section */}
                    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-200 px-6 py-4">
                            <h3 className="flex items-center text-lg font-semibold text-gray-900">
                                <div className="mr-3 h-2 w-2 rounded-full bg-emerald-500"></div>
                                Quotes
                                <span className="ml-2 rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">{data.project_quotes.length}</span>
                            </h3>
                        </div>
                        <div className="p-6">
                            {data.project_quotes.length > 0 ? (
                                <div className="space-y-3">
                                    {data.project_quotes.map((quote) => (
                                        <div
                                            key={quote.id}
                                            className="rounded-lg bg-gray-50 p-4 transition-colors hover:bg-gray-100"
                                        >
                                            <div className="flex items-center justify-between">
                                                <Link
                                                    href={quote.url}
                                                    target="_blank"
                                                    className="flex-1 font-medium text-blue-600 hover:text-blue-800"
                                                >
                                                    {quote.name}
                                                </Link>
                                                <Button
                                                    danger
                                                    type="text"
                                                    size="small"
                                                    onClick={() => showDeleteConfirm(quote.id, "quote")}
                                                    className="ml-2 hover:bg-red-50"
                                                >
                                                    Delete
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="py-8 text-center">
                                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                                        <svg
                                            className="h-6 w-6 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                            />
                                        </svg>
                                    </div>
                                    <p className="text-gray-500">No quotes available</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {EsysPermissions.canViewInvoices && (
                        <>
                            {/* Invoices Section */}
                            <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
                                <div className="border-b border-gray-200 px-6 py-4">
                                    <h3 className="flex items-center text-lg font-semibold text-gray-900">
                                        <div className="mr-3 h-2 w-2 rounded-full bg-amber-500"></div>
                                        Invoices
                                        <span className="ml-2 rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">
                                            {data.project_invoices.length}
                                        </span>
                                    </h3>
                                </div>
                                <div className="p-6">
                                    {data.project_invoices.length > 0 ? (
                                        <div className="space-y-3">
                                            {data.project_invoices.map((invoice) => (
                                                <div
                                                    key={invoice.id}
                                                    className="rounded-lg bg-gray-50 p-4 transition-colors hover:bg-gray-100"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex-1">
                                                            {invoice.url === "" ? (
                                                                <div className="flex items-center gap-2">
                                                                    <span
                                                                        className="font-medium text-gray-900"
                                                                        title="This invoice is not confirmed"
                                                                    >
                                                                        {invoice.name}
                                                                    </span>
                                                                    <IoIosWarning className="h-5 w-5 text-amber-500" />
                                                                </div>
                                                            ) : (
                                                                <Link
                                                                    href={invoice.url}
                                                                    target="_blank"
                                                                    className="font-medium text-blue-600 hover:text-blue-800"
                                                                >
                                                                    {invoice.name}
                                                                </Link>
                                                            )}
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            {invoice.url === "" && (
                                                                <Button
                                                                    type="text"
                                                                    size="small"
                                                                    onClick={() => navigate(`/invoices/updateInvoice/${invoice.id}`)}
                                                                    className="text-green-600 hover:bg-green-50"
                                                                >
                                                                    Edit
                                                                </Button>
                                                            )}
                                                            <Button
                                                                danger
                                                                type="text"
                                                                size="small"
                                                                onClick={() => showDeleteConfirm(invoice.id, "invoice")}
                                                                className="hover:bg-red-50"
                                                            >
                                                                Delete
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="py-8 text-center">
                                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                                                <svg
                                                    className="h-6 w-6 text-gray-400"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                                                    />
                                                </svg>
                                            </div>
                                            <p className="text-gray-500">No invoices available</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}

                    {/* Tasks Section */}
                    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-200 px-6 py-4">
                            <h3 className="flex items-center text-lg font-semibold text-gray-900">
                                <div className="mr-3 h-2 w-2 rounded-full bg-blue-500"></div>
                                Tasks
                                <span className="ml-2 rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">{data.tasks.length}</span>
                            </h3>
                        </div>
                        <div className="p-6">
                            {data.tasks.length > 0 ? (
                                <div className="space-y-4">
                                    {data.tasks.map((task) => (
                                        <div
                                            key={task.id}
                                            className="rounded-lg bg-gray-50 p-4 transition-colors hover:bg-gray-100"
                                        >
                                            <h4 className="mb-3 font-medium text-gray-900">{task.name}</h4>
                                            <div className="space-y-2 text-sm">
                                                <div className="flex items-center">
                                                    <span className="w-16 text-gray-500">Status:</span>
                                                    <Tag className="ml-2 rounded-full border-blue-200 bg-blue-100 px-2 py-1 text-blue-800">
                                                        {task.status}
                                                    </Tag>
                                                </div>
                                                <div className="flex items-center">
                                                    <span className="w-16 text-gray-500">Start:</span>
                                                    <span className="ml-2 text-gray-900">{task.start_date}</span>
                                                </div>
                                                <div className="flex items-center">
                                                    <span className="w-16 text-gray-500">Deadline:</span>
                                                    <span className="ml-2 text-gray-900">{task.deadline}</span>
                                                </div>
                                                <div className="flex items-start">
                                                    <span className="w-16 text-gray-500">Team:</span>
                                                    <div className="ml-2 flex flex-wrap gap-1">
                                                        {task.employees.map((emp) => (
                                                            <Tag
                                                                key={emp.id}
                                                                className="rounded-full border-purple-200 bg-purple-100 px-2 py-1 text-xs text-purple-800"
                                                            >
                                                                {emp.name}
                                                            </Tag>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="py-8 text-center">
                                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                                        <svg
                                            className="h-6 w-6 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                                            />
                                        </svg>
                                    </div>
                                    <p className="text-gray-500">No tasks found</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetails;
