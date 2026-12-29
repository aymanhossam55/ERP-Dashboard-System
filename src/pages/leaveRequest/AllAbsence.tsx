import { useState } from "react";
import { Space, Spin } from "antd";
import TableComponent from "../../components/reuse/Tablecomponent";
import useFetchAbsence from "../../hooks/LeaveRequest/Absence";
import LeaveFilterModal from "./UpdateAbsenceStatus";
import { useNavigate } from "react-router-dom";
import { EditOutlined, EyeOutlined } from "@ant-design/icons";

const AllAbsence = () => {
    const [page, setPage] = useState(1);
    const { data, isLoading, isError, refetch } = useFetchAbsence(page);

    const absence = Array.isArray(data?.data) ? data.data : [];
    const total = data?.meta?.total || 0;

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

    const navigate = useNavigate();

    const openModal = (userId: number) => {
        setSelectedUserId(userId);
        setModalOpen(true);
    };

    const closeModal = () => {
        setSelectedUserId(null);
        setModalOpen(false);
    };

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Employee Name",
            dataIndex: "employee",
            key: "employee",
        },
        {
            title: "Employee Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Date",
            dataIndex: "end_date",
            key: "end_date",
        },
        {
            title: "Reason",
            dataIndex: "reason",
            key: "reason",
        },
        {
            title: "Type",
            dataIndex: "type",
            key: "type",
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
                        onClick={() => navigate(`/absence/${record.id}`)}
                    />

                    <EditOutlined
                        style={{ cursor: "pointer" }}
                        onClick={() => openModal(record.id)}
                    />
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div className="my-4 flex justify-between">
                <h2 className="title mb-8">All Absence</h2>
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
            {selectedUserId !== null && (
                <LeaveFilterModal
                    open={modalOpen}
                    onClose={closeModal}
                    userId={selectedUserId}
                    onUpdated={refetch}
                />
            )}
        </div>
    );
};

export default AllAbsence;
