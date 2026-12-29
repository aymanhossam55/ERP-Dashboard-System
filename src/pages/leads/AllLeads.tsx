import { useState } from "react";
import TableComponent from "../../components/reuse/Tablecomponent";
import { Modal, Space } from "antd";
import { DeleteOutlined, EditOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import useFetchLeads from "../../hooks/leads/AllLeads";
import { useNavigate } from "react-router";
import useDeleteClient from "../../hooks/clients/DeleteClient";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";

const AllLeads = () => {
    const [page, setPage] = useState(1);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [leadToDelete, setLeadToDelete] = useState<number | null>(null);
    const { data, isLoading } = useFetchLeads(page);
    const { mutate: deleteLead, isPending } = useDeleteClient();
    const navigate = useNavigate();

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canView: EmployeePermissions("view_client"),
        canEdit: EmployeePermissions("edit_client"),
        canDelete: EmployeePermissions("delete_client"),
        canCreate: EmployeePermissions("create_client"),
    };

    const leads = data?.data || [];
    const total = data?.meta.total || 0;

    const showDeleteConfirm = (id: number) => {
        setLeadToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (leadToDelete !== null) {
            console.log(leadToDelete);

            deleteLead(leadToDelete);
            setIsModalVisible(false);
            setLeadToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setLeadToDelete(null);
    };

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Client Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Phone number",
            dataIndex: "phone",
            key: "phone",
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Gender",
            dataIndex: "gender",
            key: "gender",
        },
        {
            title: "Country",
            dataIndex: "country",
            key: "country",
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: any) => (
                <Space className="gap-4">
                    {EsysPermissions.canView && EsysPermissions.canEdit && (
                        <EditOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() => navigate(`/leads/profile/account-details/${record.id}`)}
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
                    <h3 className="mt-4 text-lg font-semibold">Are you sure you want to delete this lead?</h3>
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

            {/* Header */}
            <div className="my-4 flex justify-between">
                <h2 className="title mb-8">All Leads</h2>
                {EsysPermissions.canCreate && (
                    <div className="btns space-x-2">
                        <button
                            className="rounded-lg bg-[#13476D] p-2 text-sm text-white"
                            onClick={() => navigate("/leads/add")}
                        >
                            Add Lead
                        </button>
                    </div>
                )}
            </div>

            {/* Table */}
            <TableComponent
                columns={columns}
                data={leads}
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

export default AllLeads;
