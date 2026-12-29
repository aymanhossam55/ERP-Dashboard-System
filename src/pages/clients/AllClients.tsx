import { useState } from "react";
import { useDebounce } from "use-debounce";
import TableComponent from "../../components/reuse/Tablecomponent";
import useFetchClients from "../../hooks/clients/AllClients";
import { Space, Modal, Input } from "antd";
import { useNavigate } from "react-router-dom";
import {
    DeleteOutlined,
    EditOutlined,
    ExclamationCircleOutlined,
    EyeOutlined,
} from "@ant-design/icons";
import useDeleteClient from "../../hooks/clients/DeleteClient";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";

const { Search } = Input;

const AllClients = () => {
    const [page, setPage] = useState(1);
    const [searchInput, setSearchInput] = useState("");
    const [debouncedSearch] = useDebounce(searchInput, 500);

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [clientToDelete, setClientToDelete] = useState<number | null>(null);

    const { data, isLoading } = useFetchClients(page, debouncedSearch);
    const { mutate: deleteClient } = useDeleteClient();
    const navigate = useNavigate();

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canView: EmployeePermissions("view_client"),
        canEdit: EmployeePermissions("edit_client"),
        canDelete: EmployeePermissions("delete_client"),
        canCreate: EmployeePermissions("create_client"),
    };

    const clients = data?.data || [];
    const total = data?.meta.total || 0;

    const showDeleteConfirm = (id: number) => {
        setClientToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (clientToDelete !== null) {
            deleteClient(clientToDelete);
            setIsModalVisible(false);
            setClientToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setClientToDelete(null);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchInput(e.target.value);
        setPage(1); // Reset to first page when searching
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
                    {EsysPermissions.canEdit && EsysPermissions.canView && (
                        <EditOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() =>
                                navigate(`/client/profile/account-details/${record.id}`)
                            }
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
            title: "View project / invoices",
            key: "action",
            render: (_: any, record: any) => (
                <Space className="gap-4">
                    {EsysPermissions.canEdit && EsysPermissions.canView && (
                        <EyeOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() =>
                                navigate(`/client/profile/showProjects_invoices/${record.id}`)
                            }
                        />
                    )}
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div className="my-4 flex justify-between">
                <h2 className="title mb-8">All Clients</h2>
                <div className="btns space-x-2">
                    {EsysPermissions.canCreate && (
                        <button
                            className="rounded-lg bg-[#13476D] p-2 text-sm text-white"
                            onClick={() => navigate("/clients/add")}
                        >
                            Add Client
                        </button>
                    )}
                </div>
            </div>

            {/* 🔍 Search input */}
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
                data={clients}
                loading={isLoading}
                pagination={{
                    total,
                    pageSize: 10,
                    current: page,
                    onChange: (p) => setPage(p),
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
                    <ExclamationCircleOutlined
                        style={{ fontSize: "40px", color: "#FF9900" }}
                    />
                    <h3 className="mt-4 text-lg font-semibold">
                        Are you sure you want to delete this client?
                    </h3>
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
        </div>
    );
};

export default AllClients;
