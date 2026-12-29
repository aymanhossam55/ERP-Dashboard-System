import { Space, Button, Modal } from "antd";
import { DeleteOutlined, EditOutlined, ExclamationCircleOutlined, EyeOutlined, FundViewOutlined } from "@ant-design/icons";
import { useState } from "react";
import TableComponent from "../../components/reuse/Tablecomponent";
import useFetchDepartments from "../../hooks/departments/AllDepartment";
import useDeleteDepartment from "../../hooks/departments/DeleteDepartment";
import AddDepartmentModal from "./AddDepartmentModal";
import { useNavigate } from "react-router-dom";
import EditDepartmentModal from "./EditDepartmentModal";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";

const AllDepartments = () => {
    const [page, setPage] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [departmentToDelete, setDepartmentToDelete] = useState<number | null>(null);
    const [editingDepartmentId, setEditingDepartmentId] = useState<number>();
    const EmployeePermissions = useEmployeeSysPermissions();

    const sysPermissions = {
        canView: EmployeePermissions("view_department"),
        canEdit: EmployeePermissions("edit_department"),
        canDelete: EmployeePermissions("delete_department"),
        canCreate: EmployeePermissions("create_department"),
    };

    const { data, isLoading, refetch } = useFetchDepartments();
    const { mutate: deleteDepartment, isPending } = useDeleteDepartment();
    const navigate = useNavigate();

    const departments = data || [];
    const total = departments.length;

    const showDeleteConfirm = (id: number) => {
        setDepartmentToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (departmentToDelete !== null) {
            deleteDepartment(departmentToDelete);
            setIsModalVisible(false);
            setDepartmentToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setDepartmentToDelete(null);
    };

    const handleView = (DepartmentID: number, departmentName: string) => {
        navigate("/all-departments/department-details", {
            state: {
                id: DepartmentID,
                DName: departmentName,
            },
        });
    };

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Department (English)",
            dataIndex: ["name", "en"],
            key: "name_en",
        },
        {
            title: "Department (Arabic)",
            dataIndex: ["name", "ar"],
            key: "name_ar",
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: any) => (
                <Space className="gap-4">
                    {sysPermissions.canView && (
                        <EyeOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() => handleView(record.id, record.name["en"])}
                        />
                    )}

                    {sysPermissions.canEdit && (
                        <EditOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                                setIsEditModalOpen(true);
                                setEditingDepartmentId(record.id);
                            }}
                        />
                    )}

                    {sysPermissions.canDelete && (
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
                    <h3 className="mt-4 text-lg font-semibold">Are you sure you want to delete this department?</h3>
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
            <div className="mb-4 flex items-center justify-between">
                <h2 className="title">All Departments</h2>
                {sysPermissions.canCreate && (
                    <Button
                        type="primary"
                        className="bg-[#13476D] text-white"
                        onClick={() => setIsModalOpen(true)}
                    >
                        Add Department
                    </Button>
                )}
            </div>

            <TableComponent
                columns={columns}
                data={departments}
                loading={isLoading || isPending}
                pagination={{
                    total,
                    pageSize: 10,
                    current: page,
                    onChange: (p) => setPage(p),
                }}
            />

            <AddDepartmentModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdded={refetch}
            />

            {typeof editingDepartmentId === "number" && (
                <EditDepartmentModal
                    departmentID={editingDepartmentId}
                    open={isEditModalOpen}
                    onClose={() => setIsEditModalOpen(false)}
                    onAdded={refetch}
                />
            )}
        </div>
    );
};

export default AllDepartments;
