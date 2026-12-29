import { useState } from "react";
import { Space, Modal } from "antd";
import { EditOutlined, DeleteOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import TableComponent from "../../components/reuse/Tablecomponent";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";
import useFetchRoles from "../../hooks/roles/useFetchRoles";
import AddRoleModal from "./AddRoleModal";
import useDeleteRole from "../../hooks/roles/useDeleteRole";
import UpdateRoleModal from "./UpdateRoleModal";

const SystemRoles = () => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [roleToDelete, setRoleToDelete] = useState<number | null>(null);
    const [isAddRoleModalVisible, setIsAddRoleModalVisible] = useState(false);
    const [isUpdateRoleModalVisible, setIsUpdateRoleModalVisible] = useState(false);
    const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);

    const { data: systemRolesData, isLoading } = useFetchRoles("employee");

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canView: EmployeePermissions("view_role_and_permission"),
        canEdit: EmployeePermissions("edit_role_and_permission"),
        canDelete: EmployeePermissions("delete_role_and_permission"),
        canCreate: EmployeePermissions("create_role_and_permission"),
    };

    const { mutate: DeleteRole, isPending } = useDeleteRole();

    const employees = systemRolesData || [];

    const showDeleteConfirm = (id: number) => {
        setRoleToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (roleToDelete !== null) {
            DeleteRole(roleToDelete);
            setIsModalVisible(false);
            setRoleToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setRoleToDelete(null);
    };

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Guard_name",
            dataIndex: "guard_name",
            key: "guard_name",
        },
        {
            title: "Created at",
            dataIndex: "created_at",
            key: "created_at",
        },
        {
            title: "Updated at",
            dataIndex: "updated_at",
            key: "updated_at",
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: any) => (
                <Space className="gap-4">
                    {EsysPermissions.canEdit && (
                        <EditOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                                setSelectedRoleId(record.id);
                                setIsUpdateRoleModalVisible(true);
                            }}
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
            <AddRoleModal
                open={isAddRoleModalVisible}
                onClose={() => setIsAddRoleModalVisible(false)}
                onAdded={() => console.log("role added")}
            />

            <UpdateRoleModal
                open={isUpdateRoleModalVisible}
                onClose={() => {
                    setIsUpdateRoleModalVisible(false);
                    setSelectedRoleId(null);
                }}
                onAdded={() => console.log("Role Updated")}
                roleId={selectedRoleId}
            />

            <Modal
                open={isModalVisible}
                onCancel={handleCancelDelete}
                footer={null}
                closable={false}
                centered
            >
                <div className="py-6 text-center">
                    <ExclamationCircleOutlined style={{ fontSize: "40px", color: "#FF9900" }} />
                    <h3 className="mt-4 text-lg font-semibold">Are you sure you want to delete this Role?</h3>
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

            <div className="my-4 flex items-center justify-between">
                <h2 className="title mb-4">All System Roles</h2>
                {EsysPermissions.canCreate && (
                    <button
                        className="rounded-lg bg-[#13476D] p-2 text-sm text-white"
                        onClick={() => setIsAddRoleModalVisible(true)}
                    >
                        Add Role
                    </button>
                )}
            </div>

            <TableComponent
                columns={columns}
                data={employees}
                loading={isLoading || isPending}
            />
        </div>
    );
};

export default SystemRoles;
