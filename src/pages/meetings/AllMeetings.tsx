import { useState } from "react";
import TableComponent from "../../components/reuse/Tablecomponent";
import { Modal, Space } from "antd";
import { DeleteOutlined, ExclamationCircleOutlined, EyeOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";
import useFetchMeetings, { Meeting } from "../../hooks/meetings/useFetchMeetings";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import useDeleteMeeting from "../../hooks/meetings/deleteMeeting";

dayjs.extend(utc);
dayjs.extend(timezone);

const AllMeetings = () => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [meetingToDelete, setMeetingToDelete] = useState<number | null>(null);
    const [currentPage, setCurrentPage] = useState(1); // ✅ pagination state
    const { data, isLoading, refetch } = useFetchMeetings(undefined, currentPage);
    const { mutate: deleteMeetingMutate } = useDeleteMeeting();
    const meetings = data?.meetings || [];
    const total = data?.pagination.meta.total;

    const navigate = useNavigate();

    const showDeleteConfirm = (id: number) => {
        setMeetingToDelete(id);
        setIsModalVisible(true);
    };

    const handleConfirmDelete = () => {
        deleteMeetingMutate(meetingToDelete!, {
            onSuccess: () => {
                refetch(); // ✅ refetch after deletion
            },
        });
        setIsModalVisible(false);
        setMeetingToDelete(null);
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setMeetingToDelete(null);
    };

    const columns = [
        { title: "ID", dataIndex: "id", key: "id" },
        { title: "Title", dataIndex: "title", key: "title" },
        { title: "Description", dataIndex: "description", key: "description" },
        {
            title: "Start Time",
            dataIndex: "start_time",
            key: "start_time",
            render: (start_time: string) => dayjs.utc(start_time).tz(Intl.DateTimeFormat().resolvedOptions().timeZone).format("YYYY-MM-DD hh:mm A"),
        },
        {
            title: "End Time",
            dataIndex: "end_time",
            key: "end_time",
            render: (end_time: string) => dayjs.utc(end_time).tz(Intl.DateTimeFormat().resolvedOptions().timeZone).format("YYYY-MM-DD hh:mm A"),
        },
        {
            title: "Organizer",
            dataIndex: "organizer",
            key: "organizer",
            render: (organizer: Meeting["organizer"]) => <span>{organizer.name}</span>,
        },
        {
            title: "Google Meet",
            dataIndex: "google_meet_link",
            key: "google_meet_link",
            render: (link: string) => (
                <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                >
                    Join Meeting
                </a>
            ),
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: Meeting) => (
                <Space className="gap-4">
                    <EyeOutlined
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/meetings/${dayjs(record.start_time).format("YYYY-MM-DD")}`)}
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
                    <h3 className="mt-4 text-lg font-semibold">Are you sure you want to delete this meeting?</h3>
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
            <div className="my-4 flex justify-between">
                <h2 className="title mb-8">All Meetings</h2>

                <div className="btns space-x-2">
                    <button
                        className="rounded-lg bg-[#13476D] p-2 text-sm text-white"
                        onClick={() => navigate("/meetings/create")}
                    >
                        Create meeting
                    </button>
                </div>
            </div>

            {/* Meetings Table */}
            <TableComponent
                columns={columns}
                data={meetings}
                loading={isLoading}
                pagination={{
                    total,
                    pageSize: 15,
                    current: currentPage,
                    onChange: (p) => setCurrentPage(p),
                }}
            />
        </div>
    );
};

export default AllMeetings;
