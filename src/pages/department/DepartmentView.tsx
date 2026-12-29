import { Space, Button, Modal } from "antd";
import { DeleteOutlined, EditOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import { useState } from "react";
import TableComponent from "../../components/reuse/Tablecomponent";
import AddDepartmentModal from "./AddDepartmentModal";
import useFetchSelectedDepartment, { DepartmentEmployee } from "../../hooks/departments/ViewDepartment";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useDeleteEmployee from "../../hooks/employees/DeleteEmployee";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";

const DepartmentView = () => {
    const [page, setPage] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [employeeToDelete, setEmployeeToDelete] = useState<number | null>(null);
    const location = useLocation();
    const navigate = useNavigate();
    const { id, DName } = location.state || {};

    const { mutate: deleteEmployee } = useDeleteEmployee();
    const { data: DepartmentViewData, refetch: refetchSelected, isLoading: SelectedIsLoading } = useFetchSelectedDepartment(page, id);

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canView: EmployeePermissions("edit_employee"),
        canEdit: EmployeePermissions("edit_employee"),
        canDelete: EmployeePermissions("delete_employee"),
    };
    const selectedDepartment = DepartmentViewData?.data.data || [];
    const total: number = DepartmentViewData?.data.meta.total ?? 0;
    const pageSize = DepartmentViewData?.data.meta.per_page || 15;

    const showDeleteConfirm = (id: number) => {
        setEmployeeToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (employeeToDelete !== null) {
            deleteEmployee(employeeToDelete);
            setIsModalVisible(false);
            setEmployeeToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setEmployeeToDelete(null);
    };

    const columns = [
        {
            title: "Employee Name",
            dataIndex: ["name"],
            key: "name",
        },
        {
            title: "Employee ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Position",
            dataIndex: "position",
            key: "position",
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Time Work",
            key: "timeWork",
            render: (_: any, record: DepartmentEmployee) => {
                if (record.shift) {
                    return `${record.shift.time_from} - ${record.shift.time_to}`;
                }
                return "N/A";
            },
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: any) => (
                <Space>
                    {EsysPermissions.canView && EsysPermissions.canEdit && (
                        <EditOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() => navigate(`/all-employees/employeeDetails/profile/${record.id}`)}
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
                    <h3 className="mt-4 text-lg font-semibold">Are you sure you want to delete this employee?</h3>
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
                <h2 className="title">{DName} Department</h2>
                <Button
                    type="primary"
                    className="bg-[#13476D] text-white"
                >
                    <Link to="/employee/add">Add Employee</Link>
                </Button>
            </div>

            <TableComponent
                columns={columns}
                data={selectedDepartment}
                loading={SelectedIsLoading}
                pagination={{
                    total,
                    pageSize: pageSize,
                    current: page,
                    onChange: (p) => setPage(p),
                }}
            />

            <AddDepartmentModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdded={refetchSelected}
            />
        </div>
    );
};
export default DepartmentView;
