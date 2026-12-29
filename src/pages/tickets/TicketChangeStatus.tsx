import { Modal, Select, Button, message } from "antd";
import { AiOutlineClose } from "react-icons/ai";
import { useState } from "react";
import useChangeTicketStatus from "../../hooks/tickets/ChangeStatus";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

const { Option } = Select;

interface TicketChangeStatusProps {
    open: boolean;
    onClose: () => void;
    ticket_id: number;
    onUpdated: () => void;
}

const TicketChangeStatus = ({ open, onClose, ticket_id, onUpdated }: TicketChangeStatusProps) => {
    const queryClient = useQueryClient();
    const [status, setStatus] = useState<string | undefined>();
    const changeStatusMutation = useChangeTicketStatus();

    const handleApply = async () => {
        if (!status) return;

        try {
            await changeStatusMutation.mutateAsync({
                ticket_id: ticket_id,
                status,
            });

            // ✅ Invalidate specific query key after mutation success
            queryClient.invalidateQueries({ queryKey: ["statistics"] });
            toast.success("Ticket status updated successfully", { position: "top-center" });
            onClose();
            onUpdated?.();
        } catch (error) {
            toast.error("Failed to update status", { position: "top-center" });
        }
    };
    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            closeIcon={<AiOutlineClose />}
            className="rounded-xl"
        >
            <div className="space-y-4 p-4">
                <h2 className="text-lg font-semibold text-[#13476D]">Change Ticket Status</h2>

                <div className="rounded-md border p-4">
                    <label className="mb-2 block text-sm font-medium text-[#13476D]">Status</label>
                    <Select
                        className="w-full"
                        placeholder="Select status"
                        value={status}
                        onChange={setStatus}
                    >
                        <Option value="open">Open</Option>
                        <Option value="in_progress">In Progress</Option>
                        <Option value="closed">Closed</Option>
                    </Select>
                </div>

                <div className="mt-6 flex justify-end gap-4">
                    <Button
                        onClick={onClose}
                        className="border-[#13476D] text-[#13476D]"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="primary"
                        className="bg-[#13476D] text-white"
                        onClick={handleApply}
                        disabled={!status}
                    >
                        Update
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default TicketChangeStatus;
