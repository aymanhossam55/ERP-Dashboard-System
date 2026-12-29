import { useState } from "react";
import { Space } from "antd";
import TableComponent from "../../components/reuse/Tablecomponent";
import useFetchPermission from "../../hooks/Permission/AskingPermission";
import { useNavigate } from "react-router-dom";
import UpdatePermissionStatus from "./UpdatePermissionStatus";
import { EyeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";

const AskingPermission = () => {
    const [page, setPage] = useState(1);
    const { data, isLoading, refetch } = useFetchPermission(page);

    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [modalOpen, setModalOpen] = useState(false);

    const absence = Array.isArray(data?.data) ? data.data : [];
    const total = data?.meta?.total || 0;

    const navigate = useNavigate();

    const openEditModal = (id: number) => {
        setSelectedId(id);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setSelectedId(null);
    };

    const handleUpdated = () => {
        closeModal();
        refetch();
    };

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Date",
            dataIndex: "date",
            key: "date",
        },
        {
            title: "Time From",
            dataIndex: "time_from",
            key: "time_from",
        },
        {
            title: "Time To",
            dataIndex: "time_to",
            key: "time_to",
        },
        {
            title: "Reason",
            dataIndex: "reason",
            key: "reason",
        },
        {
            title: "Manager",
            dataIndex: "manager",
            key: "manager",
        },
        {
            title: "employee Id",
            dataIndex: "employee_id",
            key: "employee_id",
        },
        {
            title: "Employee",
            dataIndex: "employee",
            key: "employee",
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
        },
        {
            title: "Reject Reason",
            dataIndex: "reject_reason",
            key: "reject_reason",
            render: (text: string | null) => text || "—",
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: any) => (
                <Space>
                    <EyeOutlined
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/asking-permission/${record.id}`)}
                    />

                    <EditOutlined
                        style={{ cursor: "pointer" }}
                        onClick={() => openEditModal(record.id)}
                    />
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div className="my-4 flex justify-between">
                <h2 className="title mb-8">Asking Permissions</h2>
            </div>
            <TableComponent
                columns={columns}
                data={absence}
                loading={isLoading}
                pagination={{
                    total,
                    pageSize: 10,
                    current: page,
                    onChange: (p) => setPage(p),
                }}
            />

            {selectedId !== null && (
                <UpdatePermissionStatus
                    open={modalOpen}
                    onClose={closeModal}
                    userId={selectedId}
                    onUpdated={handleUpdated}
                />
            )}
        </div>
    );
};

export default AskingPermission;
