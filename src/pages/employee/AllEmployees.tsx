import { useState, useEffect, useMemo } from "react";
import { Avatar, Space, Input, Modal } from "antd";
import { EditOutlined, DeleteOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import debounce from "lodash.debounce";
import TableComponent from "../../components/reuse/Tablecomponent";
import useGetEmployee from "../../hooks/employees/useGetEmployee";
import useDeleteEmployee from "../../hooks/employees/DeleteEmployee";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";
import { useNavigate } from "react-router-dom";
import AddAdminModal from "../../components/reuse/AddAdminModal";

const { Search } = Input;

const AllEmployees = () => {
    const [searchInput, setSearchInput] = useState(""); // User input (typed immediately)
    const [searchTerm, setSearchTerm] = useState(""); // Debounced term used for API
    const [page, setPage] = useState(1);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [employeeToDelete, setEmployeeToDelete] = useState<number | null>(null);
    const [isAddAdminModalVisible, setIsAddAdminModalVisible] = useState(false);

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canView: EmployeePermissions("edit_employee"),
        canEdit: EmployeePermissions("edit_employee"),
        canDelete: EmployeePermissions("delete_employee"),
        canCreate: EmployeePermissions("create_employee"),
    };

    // ✅ Fetch employees based on searchTerm and page
    const { data, isLoading } = useGetEmployee(searchTerm, page);
    const { mutate: DeleteEmployee } = useDeleteEmployee();
    const navigate = useNavigate();

    const employees = data?.data || [];
    const total = data?.meta?.total || 0;
    const pageSize = data?.meta?.per_page || 15;

    const showDeleteConfirm = (id: number) => {
        setEmployeeToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (employeeToDelete !== null) {
            DeleteEmployee(employeeToDelete);
            setIsModalVisible(false);
            setEmployeeToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setEmployeeToDelete(null);
    };

    // ✅ Debounce function created once with useMemo
    const debouncedSearch = useMemo(
        () =>
            debounce((value: string) => {
                setSearchTerm(value);
                setPage(1); // Reset page when searching
            }, 500),
        [],
    );

    // ✅ Clean up debounce on unmount
    useEffect(() => {
        return () => {
            debouncedSearch.cancel();
        };
    }, [debouncedSearch]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchInput(value);
        debouncedSearch(value); // Triggers after 500ms of no typing
    };

    const handleCreateAdmin = () => {
        setIsAddAdminModalVisible(true);
    };

    const columns = [
        {
            title: "Employee",
            dataIndex: "name",
            key: "name",
            render: (_: any, record: any) => (
                <Space>
                    <Avatar src={record.imag || "/default-avatar.png"} />
                    {record.name}
                </Space>
            ),
        },
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Role",
            dataIndex: "roles",
            key: "roles",
        },
        {
            title: "Department",
            dataIndex: ["department", "name", "en"],
            key: "department",
        },
        {
            title: "Shift",
            dataIndex: "shift",
            key: "shift",
            render: (shift: any) => shift?.title || "N/A",
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: any) => (
                <Space className="gap-4">
                    {EsysPermissions.canEdit && (
                        <EditOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() => navigate(`employeeDetails/profile/${record.id}`)}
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

            <AddAdminModal
                isVisible={isAddAdminModalVisible}
                onCancel={() => setIsAddAdminModalVisible(false)}
                onSubmit={() => {
                    // Handle form submission here if needed
                    setIsAddAdminModalVisible(false);
                }}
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

            <div className="my-4 flex items-center justify-between">
                <h2 className="title mb-4">All Employees</h2>
                {EsysPermissions.canCreate && (
                    <div className="flex gap-5">
                        {/* <button
                            className="rounded-lg bg-[#13476D] p-2 text-sm text-white"
                            onClick={handleCreateAdmin}
                        >
                            Add Admin
                        </button> */}

                        <button
                            className="rounded-lg bg-[#13476D] p-2 text-sm text-white"
                            onClick={() => navigate("/all-employees/add")}
                        >
                            Add Employee
                        </button>
                    </div>
                )}
            </div>

            {/* ✅ Auto-search input */}
            <div className="mb-4">
                <Search
                    className="w-full [&_.ant-btn-primary]:border-[#13476D] [&_.ant-btn-primary]:bg-[#13476D] [&_.ant-input]:border-[#13476D] [&_.ant-input]:focus:border-[#13476D]"
                    placeholder="Search by name, email..."
                    allowClear
                    value={searchInput}
                    onChange={handleInputChange}
                />
            </div>

            <TableComponent
                columns={columns}
                data={employees}
                loading={isLoading}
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

export default AllEmployees;
