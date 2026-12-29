import { useState } from "react";
import { Button, Space, Tag } from "antd";
import { EyeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import TableComponent from "../../components/reuse/Tablecomponent";
import useFetchProjects from "../../hooks/projects/AllProject";
import { Avatar } from "antd";
import { Modal } from "antd";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import useDeleteProjects from "../../hooks/projects/DeleteProjects";
import { useNavigate } from "react-router";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";

const AllProjects = () => {
    const [page, setPage] = useState(1);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [projectToDelete, setProjectToDelete] = useState<number | null>(null);

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canView: EmployeePermissions("view_project"),
        canEdit: EmployeePermissions("edit_project"),
        canDelete: EmployeePermissions("delete_project"),
        canCreate: EmployeePermissions("create_project"),
        canCreateInvoice: EmployeePermissions("create_invoice"),
        canCrateQuote: EmployeePermissions("create_quote"),
    };

    const { mutate: deleteProject, isPending } = useDeleteProjects();

    const { data, isLoading } = useFetchProjects(page);

    const navigate = useNavigate();

    const projects = data?.data || [];
    const total = data?.meta?.total || 0;
    const pageSize = data?.meta?.per_page || 15;

    const showDeleteConfirm = (id: number) => {
        setProjectToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (projectToDelete !== null) {
            deleteProject(projectToDelete);
            setIsModalVisible(false);
            setProjectToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setProjectToDelete(null);
    };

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
                    {EsysPermissions.canView && (
                        <EyeOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() => navigate(`/projects/${record.id}`)}
                        />
                    )}
                    {EsysPermissions.canEdit && EsysPermissions.canView && (
                        <EditOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() => navigate(`/projects/update/${record.id}`)}
                        />
                    )}
                    {EsysPermissions.canDelete && (
                        <DeleteOutlined
                            style={{ cursor: "pointer", color: "red" }}
                            onClick={() => showDeleteConfirm(record.id)}
                        />
                    )}
                </Space>
            ),
        },
        {
            title: "Additional Action",
            key: "action",
            render: (_: any, record: any) => (
                <Space>
                    {EsysPermissions.canCreateInvoice && (
                        <button
                            style={{
                                backgroundColor: "#13476D",
                                color: "#fff",
                                border: "none",
                                padding: "4px 12px",
                                borderRadius: "6px",
                                cursor: "pointer",
                                fontWeight: 500,
                            }}
                            onClick={() => navigate(`/projects/${record.id}/add-invoice`)}
                        >
                            Add Invoice
                        </button>
                    )}
                    {EsysPermissions.canCrateQuote && (
                        <button
                            style={{
                                backgroundColor: "#1e9b6c",
                                color: "#fff",
                                border: "none",
                                padding: "4px 12px",
                                borderRadius: "6px",
                                cursor: "pointer",
                                fontWeight: 500,
                            }}
                            onClick={() => navigate(`/projects/${record.id}/add-quote`)}
                        >
                            Add Quote
                        </button>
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
            </Modal>
            <div className="flex justify-between">
                <h2 className="title mb-8">All Projects</h2>
                {EsysPermissions.canCreate && (
                    <Button
                        className="border-[#13476D] bg-[#13476D] text-white"
                        onClick={() => navigate("/projects/add")}
                    >
                        Add Project
                    </Button>
                )}
            </div>
            <TableComponent
                columns={columns}
                data={projects}
                loading={isLoading || isPending}
                pagination={{
                    total,
                    pageSize,
                    current: page,
                    onChange: (p) => setPage(p),
                }}
            />
        </div>
    );
};

export default AllProjects;
