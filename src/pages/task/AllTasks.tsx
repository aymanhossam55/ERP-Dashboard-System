import { useState } from "react";
import { Space, Tag } from "antd";
import { EyeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import TableComponent from "../../components/reuse/Tablecomponent";
import useFetchTasks from "../../hooks/tasks/AllTask";
import { useNavigate } from "react-router-dom";
import useDeleteTask from "../../hooks/tasks/DeleteTask";
import { Modal } from "antd";
import { ExclamationCircleOutlined } from "@ant-design/icons";

const AllTasks = () => {
    const [page, setPage] = useState(1);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState<number | null>(null);

    const navigate = useNavigate();

    const { data, isLoading } = useFetchTasks(page);
    const { mutate: deleteTask } = useDeleteTask();

    const tasks = data?.data || [];
    const total = data?.meta?.total || 0;
    const pageSize = data?.meta?.per_page || 15;

    const showDeleteConfirm = (id: number) => {
        setTaskToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        if (taskToDelete !== null) {
            deleteTask(taskToDelete);
            setIsModalVisible(false);
            setTaskToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setTaskToDelete(null);
    };

    const columns = [
        {
            title: "Task Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Project",
            dataIndex: "project",
            key: "project",
        },
        {
            title: "Employees",
            dataIndex: "employees",
            key: "employees",
            render: (employees: { id: number; name: string }[]) => (employees.length > 0 ? employees.map((emp) => emp.name).join(", ") : "N/A"),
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
                    <EyeOutlined
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/task/${record.id}`)}
                    />
                    <EditOutlined
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/task/update/${record.id}`)}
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
            <Modal
                open={isModalVisible}
                onCancel={handleCancelDelete}
                footer={null}
                closable={false}
                centered
            >
                <div className="py-6 text-center">
                    <ExclamationCircleOutlined style={{ fontSize: "40px", color: "#FF9900" }} />
                    <h3 className="mt-4 text-lg font-semibold">Are you sure you want to delete this task?</h3>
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
            <div className="my-4 flex justify-between">
                <h2 className="title mb-8">All Tasks</h2>
                <div className="btns space-x-2">
                    <button
                        className="rounded-lg bg-[#13476D] p-2 text-sm text-white"
                        onClick={() => navigate("/tasks/add")}
                    >
                        Add Task
                    </button>
                </div>
            </div>
            <TableComponent
                columns={columns}
                data={tasks}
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

export default AllTasks;
