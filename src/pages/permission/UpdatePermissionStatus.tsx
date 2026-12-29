import { Modal, Checkbox, Button, Input } from "antd";
import { AiOutlineClose } from "react-icons/ai";
import { useState } from "react";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

interface UpdatePermissionStatusProps {
    open: boolean;
    onClose: () => void;
    userId: number;
    onUpdated: () => void;
}

const UpdatePermissionStatus = ({ open, onClose, userId, onUpdated }: UpdatePermissionStatusProps) => {
    const [status, setStatus] = useState<string[]>([]);
    const [rejectReason, setRejectReason] = useState<string>("");
    const [loading, setLoading] = useState(false);

    const handleCheckbox = (value: string) => {
        setStatus([value]);
    };

    const handleApply = async () => {
        if (status.length === 0) return;

        const selectedStatus = status[0];
        const body: any = {
            status: selectedStatus,
        };

        if (selectedStatus === "rejected") {
            if (!rejectReason.trim()) return;
            body.reject_reason = rejectReason;
        }

        setLoading(true);
        try {
            await apiClient.post(`/api/dashboard/permissionRequest/updateStatus/${userId}`, body);
            toast.success("Permission status updated successfully", { position: "top-center" }); // ⬅️ toast on success
            onClose();
            onUpdated();
        } catch (err) {
            console.error("Failed to update permission status", err);
            toast.error("Failed to update permission status "); // optional: toast on error
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            closeIcon={<AiOutlineClose />}
            className="rounded-xl"
            style={{ backdropFilter: "blur(5px)" }}
        >
            <div className="space-y-4 p-4">
                <h2 className="text-lg font-semibold text-[#13476D]">Permission Status</h2>

                <div className="rounded-md border p-4">
                    <label className="mb-2 block text-sm font-medium text-[#13476D]">Status</label>
                    <div className="flex justify-between">
                        {["approved", "rejected", "pending"].map((s) => (
                            <Checkbox
                                key={s}
                                checked={status.includes(s)}
                                onChange={() => handleCheckbox(s)}
                                style={{ color: "#13476D" }}
                            >
                                {s.charAt(0).toUpperCase() + s.slice(1)}
                            </Checkbox>
                        ))}
                    </div>
                </div>

                {status[0] === "rejected" && (
                    <div className="rounded-md border p-4">
                        <label className="mb-2 block text-sm font-medium text-[#13476D]">Reject Reason</label>
                        <Input.TextArea
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="Enter reason for rejection"
                            rows={3}
                        />
                    </div>
                )}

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
                        loading={loading}
                        onClick={handleApply}
                        disabled={status.length === 0 || (status[0] === "rejected" && !rejectReason.trim())}
                    >
                        Update
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default UpdatePermissionStatus;
