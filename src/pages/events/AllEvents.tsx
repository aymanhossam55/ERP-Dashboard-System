import { useState } from "react";
import { Pagination, Button, Spin, Modal } from "antd";
import { PlusOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import useFetchEvents from "../../hooks/events/AllEvents";
import useDeleteEvent from "../../hooks/events/DeleteEvent";
import AddEventModal from "./AddEvent";
import UpdateEvent from "./UpdateEvent";

const AllEvents = () => {
    const [page, setPage] = useState(1);
    const [pageSize] = useState(4);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [eventToDelete, setEventToDelete] = useState<number | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [eventToUpdate, setEventToUpdate] = useState(null);

    const { mutate: deleteEvent } = useDeleteEvent();
    const { data = [], isLoading, refetch } = useFetchEvents();

    const paginatedData = data.slice((page - 1) * pageSize, page * pageSize);
    const total = data.length;

    const showDeleteConfirm = (id: number) => {
        setEventToDelete(id);
        setIsModalVisible(true);
    };

    const handleUpdateClick = (event: any) => {
        setEventToUpdate(event);
        setIsUpdateModalOpen(true);
    };

    const handleConfirmDelete = () => {
        if (eventToDelete !== null) {
            deleteEvent(eventToDelete, {
                onSuccess: () => {
                    refetch();
                },
            });
            setIsModalVisible(false);
            setEventToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setIsModalVisible(false);
        setEventToDelete(null);
    };

    return (
        <div>
            <style>
                {`
                    .dark .ant-pagination .ant-pagination-prev button,
                    .dark .ant-pagination .ant-pagination-next button {
                        color: white !important;
                        border-color: white !important;
                    }
                `}
            </style>

            <Modal
                open={isModalVisible}
                onCancel={handleCancelDelete}
                footer={null}
                closable={false}
                centered
            >
                <div className="py-6 text-center">
                    <ExclamationCircleOutlined style={{ fontSize: "40px", color: "#FF9900" }} />
                    <h3 className="mt-4 text-lg font-semibold">Are you sure you want to delete this event?</h3>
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
                <h2 className="text-xl font-semibold">Events</h2>
                <Button
                    className="border-[#13476D] bg-[#13476D] p-2 text-white"
                    icon={<PlusOutlined />}
                    onClick={() => setIsAddModalOpen(true)}
                >
                    Add Event
                </Button>
            </div>

            {isLoading ? (
                <div className="flex h-40 items-center justify-center">
                    <Spin size="large" />
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {paginatedData.map((event) => (
                        <div
                            key={event.id}
                            className="rounded border p-3 shadow-sm"
                        >
                            <div className="mb-2 flex items-center justify-between">
                                <h3 className="text-lg font-semibold">{event.title.en}</h3>
                                <div className="space-x-2">
                                    <span
                                        className="cursor-pointer text-sm text-[#13476D]"
                                        onClick={() => showDeleteConfirm(event.id)}
                                    >
                                        Delete
                                    </span>
                                    <span
                                        className="cursor-pointer text-sm text-[#13476D]"
                                        onClick={() => handleUpdateClick(event)}
                                    >
                                        Update
                                    </span>
                                </div>
                            </div>
                            <p className="text-sm text-gray-500">Starts On Date - Ends On Date</p>
                            {event.background ? (
                                <img
                                    src={event.background}
                                    alt="Event Background"
                                    className="mt-2 h-64 w-full rounded object-fill"
                                />
                            ) : (
                                <div className="mt-2 h-32 w-full rounded bg-gray-300" />
                            )}
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-6 flex items-center justify-between">
                <Pagination
                    current={page}
                    pageSize={pageSize}
                    hideOnSinglePage
                    total={total}
                    onChange={(p) => setPage(p)}
                    showSizeChanger={false}
                />
                <span className="text-sm text-gray-600">
                    Showing {Math.min((page - 1) * pageSize + 1, total)} to {Math.min(page * pageSize, total)} out of {total} records
                </span>
            </div>

            <AddEventModal
                open={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdded={() => {
                    refetch();
                    setIsAddModalOpen(false);
                }}
            />

            <UpdateEvent
                open={isUpdateModalOpen}
                onClose={() => setIsUpdateModalOpen(false)}
                event={eventToUpdate}
                onUpdated={() => {
                    refetch();
                    setIsUpdateModalOpen(false);
                }}
            />
        </div>
    );
};

export default AllEvents;
