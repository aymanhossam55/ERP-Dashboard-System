import { useState } from "react";
import TableComponent from "../../components/reuse/Tablecomponent";
import { Space, Modal } from "antd";
import { useNavigate } from "react-router-dom";
import { DeleteOutlined, EditOutlined, ExclamationCircleOutlined, EyeOutlined } from "@ant-design/icons";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";
import useFetchBranches from "../../hooks/branches/AllBranches";
import useDeleteBranch from "../../hooks/branches/DeleteBranch";

const AllBranches = () => {
    const [page, setPage] = useState(1);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [BranchToDelete, setBranchToDelete] = useState<number | null>(null);
    const { data: BranchedData, isLoading: BranchesLoadingState } = useFetchBranches();
    const { mutate: deleteBranch, isPending: DeleteBranchLoadState } = useDeleteBranch();
    const navigate = useNavigate();

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canView: EmployeePermissions("view_branch"),
        canEdit: EmployeePermissions("edit_branch"),
        canDelete: EmployeePermissions("delete_branch"),
        canCreate: EmployeePermissions("create_branch"),
    };

    const Branches = BranchedData || [];

    const showDeleteConfirm = (id: number) => {
        setBranchToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (BranchToDelete !== null) {
            deleteBranch(BranchToDelete);
            setIsModalVisible(false);
            setBranchToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setBranchToDelete(null);
    };

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Name",
            dataIndex: ["name", "en"],
            key: "name",
        },
        {
            title: "Country",
            dataIndex: ["country", "name", "en"],
            key: "country",
        },
        {
            title: "City",
            dataIndex: ["city", "en"],
            key: "city",
        },
        {
            title: "Address",
            dataIndex: "address",
            key: "address",
        },
        {
            title: "Phone",
            dataIndex: "phone",
            key: "phone",
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: any) => (
                <Space className="gap-4">
                    {EsysPermissions.canView && (
                        <EyeOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() => navigate(`show/${record.id}`)}
                        />
                    )}
                    {EsysPermissions.canEdit && EsysPermissions.canView && (
                        <EditOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() => navigate(`update/${record.id}`)}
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
            <div className="my-4 flex justify-between">
                <h2 className="title mb-8">All Branches</h2>
                <div className="btns space-x-2">
                    {EsysPermissions.canCreate && (
                        <button
                            className="rounded-lg bg-[#13476D] p-2 text-sm text-white"
                            onClick={() => navigate("add")}
                        >
                            Add Branch
                        </button>
                    )}
                </div>
            </div>

            <TableComponent
                columns={columns}
                data={Branches}
                loading={BranchesLoadingState || DeleteBranchLoadState}
                pagination={{
                    pageSize: 100,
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
                    <ExclamationCircleOutlined style={{ fontSize: "40px", color: "#FF9900" }} />
                    <h3 className="mt-4 text-lg font-semibold">Are you sure you want to delete this branch?</h3>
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

export default AllBranches;
