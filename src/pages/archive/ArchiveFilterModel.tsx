import { Modal, Radio, Button } from "antd";
import { AiOutlineClose } from "react-icons/ai";
import { useEffect, useState } from "react";

interface ArchiveFilters {
    classifications?: string[];
    time_line?: string[];
    types?: string[];
}

interface ArchiveFilterModalProps {
    open: boolean;
    onClose: () => void;
    onApply: (filters: ArchiveFilters) => void;
    defaultFilters: ArchiveFilters;
}

const ArchiveFilterModal = ({ open, onClose, onApply, defaultFilters }: ArchiveFilterModalProps) => {
    const [classification, setClassification] = useState<string | undefined>(defaultFilters.classifications?.[0]);
    const [timeLine, setTimeLine] = useState<string | undefined>(defaultFilters.time_line?.[0]);
    const [type, setType] = useState<string | undefined>(defaultFilters.types?.[0]);

    useEffect(() => {
        if (open) {
            setClassification(defaultFilters.classifications?.[0]);
            setTimeLine(defaultFilters.time_line?.[0]);
            setType(defaultFilters.types?.[0]);
        }
    }, [defaultFilters, open]);

    const handleApply = () => {
        onApply({
            classifications: classification ? [classification] : [],
            time_line: timeLine ? [timeLine] : [],
            types: type ? [type] : [],
        });
        onClose();
    };

    const handleToggle = (value: string, current: string | undefined, setter: (val: string | undefined) => void) => {
        setter(current === value ? undefined : value);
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
                <h2 className="text-lg font-semibold text-[#13476D]">Archive Filter</h2>

                {/* Archive Classification */}
                <div className="rounded-md border p-4">
                    <label className="mb-2 block text-sm font-medium text-[#13476D]">Archive classification</label>
                    <Radio.Group
                        value={classification}
                        className="flex justify-between"
                    >
                        {["public", "secret", "top_secret"].map((val) => (
                            <Radio
                                key={val}
                                value={val}
                                checked={classification === val}
                                onClick={() => handleToggle(val, classification, setClassification)}
                            >
                                {val.charAt(0).toUpperCase() + val.slice(1)}
                            </Radio>
                        ))}
                    </Radio.Group>
                </div>

                {/* Archive Time Line */}
                <div className="rounded-md border p-4">
                    <label className="mb-2 block text-sm font-medium text-[#13476D]">Archive time_line</label>
                    <Radio.Group
                        value={timeLine}
                        className="flex justify-between"
                    >
                        {["active", "medium_term", "long_term", "deleted"].map((val) => (
                            <Radio
                                key={val}
                                value={val}
                                checked={timeLine === val}
                                onClick={() => handleToggle(val, timeLine, setTimeLine)}
                            >
                                {val.charAt(0).toUpperCase() + val.slice(1).replace(/_/g, " ")}
                            </Radio>
                        ))}
                    </Radio.Group>
                </div>

                {/* Archive Type */}
                <div className="rounded-md border p-4">
                    <label className="mb-2 block text-sm font-medium text-[#13476D]">Archive type</label>
                    <Radio.Group
                        value={type}
                        className="flex flex-wrap gap-2"
                    >
                        {["permission_request", "leave_request", "project_file", "quote", "employee_file", "task_file", "invoice"].map((val) => (
                            <Radio
                                key={val}
                                value={val}
                                checked={type === val}
                                onClick={() => handleToggle(val, type, setType)}
                            >
                                {val
                                    .split("_")
                                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                                    .join(" ")}
                            </Radio>
                        ))}
                    </Radio.Group>
                </div>

                {/* Buttons */}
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
                    >
                        Apply Filter
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default ArchiveFilterModal;
