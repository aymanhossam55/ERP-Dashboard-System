import { useState } from "react";
import TableComponent from "../../components/reuse/Tablecomponent";
import { Modal, Space, Tag } from "antd";
import { DeleteOutlined, EditOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";
import useFetchInvoices from "../../hooks/invoices/AllInvoices";
import useDeleteInvoice from "../../hooks/invoices/DeleteInvoice";
import type { Invoice } from "../../hooks/invoices/AllInvoices";

const AllInvoices = () => {
    const [page, setPage] = useState(1);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [invoiceToDelete, setInvoiceToDelete] = useState<number | null>(null);

    const { data, isLoading } = useFetchInvoices(page);
    const { mutate: DeleteInvoiceMutate, isPending } = useDeleteInvoice();
    const navigate = useNavigate();

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canDeleteInvoices: EmployeePermissions("edit_project"),
        canEditInvoices: EmployeePermissions("edit_project"),
    };

    const invoices = data?.data || [];
    const total = data?.meta.total || 0;

    const showDeleteConfirm = (id: number) => {
        setInvoiceToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (invoiceToDelete !== null) {
            DeleteInvoiceMutate(invoiceToDelete);
            setIsModalVisible(false);
            setInvoiceToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setInvoiceToDelete(null);
    };

    const columns = [
        { title: "Invoice ID", dataIndex: "id", key: "id" },
        { title: "Invoice Name", dataIndex: "name", key: "name" },
        { title: "Quantity", dataIndex: "quantity", key: "quantity" },
        { title: "Price", dataIndex: "price", key: "price" },
        { title: "VAT", dataIndex: "vat", key: "vat" },
        { title: "Total", dataIndex: "total", key: "total" },
        { title: "Due Date", dataIndex: "due_date", key: "due_date" },
        {
            title: "Invoice",
            dataIndex: "url",
            key: "url",
            render: (url: string) =>
                url ? (
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                    >
                        View PDF
                    </a>
                ) : (
                    <span className="text-gray-400">No file</span>
                ),
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (status: string) => <Tag color={status === "pending" ? "orange" : "green"}>{status}</Tag>,
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: Invoice) => (
                <Space className="gap-4">
                    {EsysPermissions.canEditInvoices && record.status === "pending" && (
                        <EditOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() => navigate(`/invoices/updateInvoice/${record.id}`)}
                        />
                    )}
                    {EsysPermissions.canDeleteInvoices && (
                        <DeleteOutlined
                            style={{ cursor: "pointer", color: "red" }}
                            onClick={() => showDeleteConfirm(record.id)}
                        />
                    )}
                </Space>
            ),
        },
    ];

    return (
        <div>
            <Modal
                open={isModalVisible}
                onCancel={handleCancelDelete}
                footer={null}
                closable={false}
                centered
            >
                <div className="py-6 text-center">
                    <ExclamationCircleOutlined style={{ fontSize: "40px", color: "#FF9900" }} />
                    <h3 className="mt-4 text-lg font-semibold">Are you sure you want to delete this Invoice?</h3>
                    <div className="mt-6 flex justify-center gap-4">
                        <button
                            className="rounded-md border border-[#13476D] px-4 py-2 text-[#13476D]"
                            onClick={handleCancelDelete}
                        >
                            Cancel
                        </button>
                        <button
                            className="rounded-md bg-[#13476D] px-4 py-2 text-white"
                            onClick={handleConfirmDelete}
                        >
                            Confirm
                        </button>
                    </div>
                </div>
            </Modal>

            <div className="my-4 flex justify-between">
                <h2 className="title mb-8">All Invoices</h2>
            </div>

            <TableComponent
                columns={columns}
                data={invoices}
                loading={isLoading || isPending}
                pagination={{
                    total,
                    pageSize: 10,
                    current: page,
                    onChange: (p) => setPage(p),
                }}
            />
        </div>
    );
};

export default AllInvoices;
