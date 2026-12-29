import { useNavigate, useParams } from "react-router-dom";
import useFetchProjects from "../../../hooks/projects/AllProject";
import { Avatar, Button, Modal, Space, Tag } from "antd";
import TableComponent from "../../../components/reuse/Tablecomponent";
import { DeleteOutlined, EditOutlined, ExclamationCircleOutlined, EyeOutlined } from "@ant-design/icons";
import { useState } from "react";

const ShowProjects_invoices = () => {
    const [page, setPage] = useState(1);
    const { id } = useParams();
    const clientId = id ? Number(id) : undefined;
    const { data: Client_projects, isLoading } = useFetchProjects(page, clientId ? [clientId] : undefined);

    const navigate = useNavigate();
    const total = Client_projects?.meta.total;
    const pageSize = Client_projects?.meta?.per_page || 15;
    const columns = [
        {
            title: "Client Name",
            dataIndex: "clientName",
            key: "clientName",
        },
        {
            title: "Project Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Members",
            dataIndex: "employees",
            key: "employees",
            render: (employees: { id: number; name: string }[]) => {
                const maxVisible = 4;
                const visibleEmployees = employees.slice(0, maxVisible);
                const remainingCount = employees.length - maxVisible;

                return (
                    <Space>
                        {visibleEmployees.map((emp) => (
                            <span
                                key={emp.id}
                                style={{
                                    backgroundColor: "#f0f0f0",
                                    padding: "4px 0px",
                                    borderRadius: "50%",
                                    display: "inline-block",
                                    minWidth: 28,
                                    textAlign: "center",
                                    fontWeight: "bold",
                                }}
                            >
                                <Avatar style={{ backgroundColor: "#87d068" }}>{emp.name?.[0]?.toUpperCase() || "?"}</Avatar>
                            </span>
                        ))}
                        {remainingCount > 0 && (
                            <span
                                style={{
                                    backgroundColor: "#d9d9d9",
                                    padding: "4px 8px",
                                    borderRadius: "50%",
                                    display: "inline-block",
                                    minWidth: 28,
                                    textAlign: "center",
                                    fontWeight: "bold",
                                    color: "#333",
                                }}
                            >
                                +{remainingCount}
                            </span>
                        )}
                    </Space>
                );
            },
        },
        {
            title: "Start Date",
            dataIndex: "start_date",
            key: "start_date",
        },
        {
            title: "Deadline",
            dataIndex: "deadline",
            key: "deadline",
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
            render: (_: any, record: any) => (
                <Space>
                    <EyeOutlined
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/projects/${record.id}`)}
                    />
                    <EditOutlined
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/projects/update/${record.id}`)}
                    />
                </Space>
            ),
        },
    ];
    return (
        <>
            <div>
                {/* <Modal
                    open={isModalVisible}
                    onCancel={handleCancelDelete}
                    footer={null}
                    closable={false}
                    centered
                >
                    <div className="py-6 text-center">
                        <ExclamationCircleOutlined style={{ fontSize: "40px", color: "#FF9900" }} />
                        <h3 className="mt-4 text-lg font-semibold">Are you sure you want to delete this project?</h3>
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
                </Modal> */}
                <div className="flex justify-between">
                    <h2 className="title mb-8">Client Projects</h2>
                    <Button
                        className="border-[#13476D] bg-[#13476D] text-white"
                        onClick={() => navigate("/projects/add")}
                    >
                        Add Project
                    </Button>
                </div>
                <TableComponent
                    columns={columns}
                    data={Client_projects?.data || []}
                    loading={isLoading}
                    pagination={{
                        total,
                        pageSize,
                        current: page,
                        onChange: (p) => setPage(p),
                    }}
                />
            </div>
        </>
    );
};

export default ShowProjects_invoices;
