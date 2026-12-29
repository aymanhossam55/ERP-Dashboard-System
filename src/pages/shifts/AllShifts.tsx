import { Space, Button, Modal } from "antd";
import { DeleteOutlined, EditOutlined, ExclamationCircleOutlined, EyeOutlined, FundViewOutlined } from "@ant-design/icons";
import { useState } from "react";
import TableComponent from "../../components/reuse/Tablecomponent";
import { useNavigate } from "react-router-dom";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";
import useFetchShifts from "../../hooks/shifts/AllShifts";
import useDeleteShift from "../../hooks/shifts/deleteShift";

const AllShifts = () => {
    const [page, setPage] = useState(1);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [shiftToDelete, setShiftToDelete] = useState<number | null>(null);
    const EmployeePermissions = useEmployeeSysPermissions();

    const sysPermissions = {
        canEdit: EmployeePermissions("edit_shift"),
        canDelete: EmployeePermissions("delete_shift"),
        canCreate: EmployeePermissions("create_shift"),
    };

    const { data: shiftsData, isLoading: shiftsLoadingState } = useFetchShifts();

    const { mutate: deleteShift } = useDeleteShift();
    const navigate = useNavigate();

    const shifts = shiftsData || [];

    const showDeleteConfirm = (id: number) => {
        setShiftToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (shiftToDelete !== null) {
            deleteShift(shiftToDelete);
            setIsModalVisible(false);
            setShiftToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setShiftToDelete(null);
    };

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Name",
            dataIndex: ["title", "en"],
            key: "title",
        },
        {
            title: "Date_from",
            dataIndex: ["date_from"],
            key: "date_from",
        },
        {
            title: "Date_to",
            dataIndex: ["date_to"],
            key: "date_to",
        },
        {
            title: "Time_from",
            dataIndex: ["time_from"],
            key: "time_from",
        },
        {
            title: "Time_to",
            dataIndex: ["time_to"],
            key: "time_to",
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: any) => (
                <Space className="gap-4">
                    {sysPermissions.canEdit && (
                        <EditOutlined
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                                navigate(`update/${record.id}`);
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
                    <h3 className="mt-4 text-lg font-semibold">Are you sure you want to delete this shift?</h3>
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
                <h2 className="title">All Shifts</h2>
                {sysPermissions.canCreate && (
                    <Button
                        type="primary"
                        className="bg-[#13476D] text-white"
                        onClick={() => navigate("add")}
                    >
                        Add Shift
                    </Button>
                )}
            </div>

            <TableComponent
                columns={columns}
                data={shifts}
                loading={shiftsLoadingState}
                pagination={{
                    pageSize: 10,
                    current: page,
                    onChange: (p) => setPage(p),
                }}
            />
        </div>
    );
};

export default AllShifts;
