import { useState } from "react";
import TableComponent from "../../components/reuse/Tablecomponent";
import { Modal, Space } from "antd";
import { DeleteOutlined, EditOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router";
import useFetchPositions from "../../hooks/positions/AllPositions";
import useDeletePosition from "../../hooks/positions/deletePosition";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";

const AllPositions = () => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [positionToDelete, setPositionToDelete] = useState<number | null>(null);

    const navigate = useNavigate();
    const { data: positions = [], isLoading, refetch } = useFetchPositions();
    const { mutate: deletePositionMutate, isPending } = useDeletePosition(); // Create this hook

    const showDeleteConfirm = (id: number) => {
        setPositionToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (positionToDelete !== null) {
            deletePositionMutate(positionToDelete, {
                onSuccess: () => refetch(),
            });
        }
        setIsModalVisible(false);
        setPositionToDelete(null);
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setPositionToDelete(null);
    };

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canView: EmployeePermissions("view_position"),
        canEdit: EmployeePermissions("edit_position"),
        canDelete: EmployeePermissions("delete_position"),
        canCreate: EmployeePermissions("create_position"),
    };

    const columns = [
        { title: "ID", dataIndex: "id", key: "id" },
        {
            title: "Name (EN)",
            dataIndex: ["name", "en"],
            key: "name_en",
        },
        {
            title: "Name (AR)",
            dataIndex: ["name", "ar"],
            key: "name_ar",
        },
        {
            title: "Manager (EN)",
            key: "manager_en",
            render: (_: any, record: any) => record.mangers?.name?.en || "—",
        },
        {
            title: "Manager (AR)",
            key: "manager_ar",
            render: (_: any, record: any) => record.mangers?.name?.ar || "—",
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: any) => (
                <Space className="gap-4">
                    <EditOutlined
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`update/${record.id}`)}
                    />
                    <DeleteOutlined
                        style={{ cursor: "pointer", color: "red" }}
                        onClick={() => showDeleteConfirm(record.id)}
                    />
                </Space>
            ),
        },
    ];

    return (
        <div>
            {/* Delete Confirmation Modal */}
            <Modal
                open={isModalVisible}
                onCancel={handleCancelDelete}
                footer={null}
                closable={false}
                centered
            >
                <div className="py-6 text-center">
                    <ExclamationCircleOutlined style={{ fontSize: "40px", color: "#FF9900" }} />
                    <h3 className="mt-4 text-lg font-semibold">Are you sure you want to delete this position?</h3>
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

            {/* Page Header */}
            <div className="my-4 flex items-center justify-between">
                <h2 className="title mb-4">All Positions</h2>
                {EsysPermissions.canCreate && (
                    <div className="flex gap-5">
                        <button
                            className="rounded-lg bg-[#13476D] p-2 text-sm text-white"
                            onClick={() => navigate("create")}
                        >
                            Add Position
                        </button>
                    </div>
                )}
            </div>

            {/* Table */}
            <TableComponent
                columns={columns}
                data={positions}
                loading={isLoading || isPending}
            />
        </div>
    );
};

export default AllPositions;
