import { useState } from "react";
import { Space, Spin } from "antd";
import TableComponent from "../../components/reuse/Tablecomponent";
import useFetchStatistics from "../../hooks/tickets/statistics";
import useFetchTickets from "../../hooks/tickets/tickets";
import TicketChangeStatus from "./TicketChangeStatus";
import { useNavigate } from "react-router";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";

const AllTickets = () => {
    const [page, setPage] = useState(1);
    const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
    const navigate = useNavigate();

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canView: EmployeePermissions("view_client_ticket"),
        canEdit: EmployeePermissions("edit_client_ticket"),
        canDelete: EmployeePermissions("delete_client_ticket"),
        canCreate: EmployeePermissions("create_client_ticket"),
    };

    const { data: statisticsData, isLoading: loadingStatistics } = useFetchStatistics();
    const { data: ticketsData, isLoading: loadingTickets, refetch } = useFetchTickets(page);

    const tickets = ticketsData?.data || [];
    const total = ticketsData?.meta.total || 0;

    const columns = [
        {
            title: "Ticket ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Title",
            dataIndex: "title",
            key: "title",
        },
        {
            title: "Client",
            dataIndex: "client",
            key: "client",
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
            title: "Messages Count",
            key: "messages",
            render: (_: any, record: any) => record.messages?.length ?? 0,
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: any) => (
                <Space>
                    {EsysPermissions.canView && (
                        <span
                            style={{ cursor: "pointer", color: "blue" }}
                            onClick={() => navigate(`/tickets/${record.id}`)}
                        >
                            View
                        </span>
                    )}

                    {EsysPermissions.canEdit && (
                        <span
                            style={{ cursor: "pointer", color: "green" }}
                            onClick={() => setSelectedTicketId(record.id)}
                        >
                            Edit
                        </span>
                    )}
                </Space>
            ),
        },
    ];

    const renderStatisticsBox = (label: string, value: number, index: number) => (
        <div
            key={label}
            className="w-1/4 rounded-lg border p-4 text-center shadow-md"
        >
            <div className="text-lg font-semibold text-gray-500">{`0${value}`}</div>
            <div className="mt-1 text-sm capitalize">{label}</div>
        </div>
    );

    return (
        <div>
            <div className="my-4 flex justify-between">
                <h2 className="title mb-8">All Tickets</h2>
            </div>

            {loadingStatistics ? (
                <div className="h-30 h-30 mb-6 flex justify-between gap-4">
                    {[...Array(3)].map((_, index) => (
                        <div
                            key={index}
                            className="skeleton h-[100px] w-1/4 rounded-lg border p-4 text-center shadow-md"
                        >
                            <div className="skeleton h-4 text-lg font-semibold"></div>
                            <div className="mt-1 h-4 text-sm capitalize"></div>
                        </div>
                    ))}
                </div>
            ) : (
                <>
                    <div className="mb-6 flex justify-between gap-4">
                        {statisticsData && Object.entries(statisticsData).map(([label, value], index) => renderStatisticsBox(label, value, index))}
                    </div>
                </>
            )}

            <TableComponent
                columns={columns}
                data={tickets}
                loading={loadingTickets}
                pagination={{
                    total,
                    pageSize: 10,
                    current: page,
                    onChange: (p) => setPage(p),
                }}
            />

            {selectedTicketId !== null && (
                <TicketChangeStatus
                    open={true}
                    onClose={() => setSelectedTicketId(null)}
                    ticket_id={selectedTicketId}
                    onUpdated={() => {
                        setSelectedTicketId(null);
                        refetch();
                    }}
                />
            )}
        </div>
    );
};

export default AllTickets;
