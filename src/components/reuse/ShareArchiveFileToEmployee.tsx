import { useEffect, useMemo, useState } from "react";
import { Form, Input, Modal, List, Avatar, Typography, Empty, Spin } from "antd";
import debounce from "lodash.debounce";
import useGetEmployee from "../../hooks/employees/useGetEmployee";
import useAssignArchiveToEmployee from "../../hooks/invoices/ShareInvoice";

const { Search } = Input;
const { Text } = Typography;

interface EmployeeIdModalProps {
    selectedArchive: number;
    open: boolean;
    onClose: () => void;
    onSubmit?: (employeeId: number) => void;
}

const ShareArchiveFileToEmployee: React.FC<EmployeeIdModalProps> = ({ selectedArchive, open, onClose, onSubmit }) => {
    const [searchInput, setSearchInput] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null);

    const { data, isLoading: isFetching } = useGetEmployee(searchTerm, 1);
    const { mutate: assignArchive, isPending: isSubmitting } = useAssignArchiveToEmployee();

    const employees = data?.data || [];

    // Debounced search
    const debouncedSearch = useMemo(
        () =>
            debounce((value: string) => {
                setSearchTerm(value);
            }, 500),
        [],
    );

    useEffect(() => {
        return () => {
            debouncedSearch.cancel();
        };
    }, [debouncedSearch]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchInput(value);
        debouncedSearch(value);
    };

    const handleEmployeeSelect = (id: number) => {
        setSelectedEmployeeId(id);
    };

    const handleSubmit = () => {
        if (selectedEmployeeId && selectedArchive) {
            assignArchive({
                employee_id: selectedEmployeeId,
                archive_id: selectedArchive,
            });
            onClose();
            if (onSubmit) {
                onSubmit(selectedEmployeeId);
            }
        }
    };

    return (
        <Modal
            open={open}
            onCancel={onClose}
            onOk={handleSubmit}
            title="Share Archive"
            width={700}
            okText="Share"
            okButtonProps={{
                style: { backgroundColor: "#13476D", borderColor: "#13476D", color: "white" },
                disabled: selectedEmployeeId === null,
                loading: isSubmitting,
            }}
        >
            <Form layout="vertical">
                <Form.Item label="Search Employee">
                    <Search
                        className="w-full [&_.ant-btn-primary]:border-[#13476D] [&_.ant-btn-primary]:bg-[#13476D] [&_.ant-input]:border-[#13476D] [&_.ant-input]:focus:border-[#13476D]"
                        placeholder="Search by name, email..."
                        allowClear
                        value={searchInput}
                        onChange={handleInputChange}
                    />
                </Form.Item>

                <Form.Item label="Select Employee">
                    {isFetching ? (
                        <div className="flex justify-center py-4">
                            <Spin size="small" />
                        </div>
                    ) : employees.length > 0 ? (
                        <List
                            bordered
                            dataSource={employees}
                            renderItem={(employee) => (
                                <List.Item
                                    className={`cursor-pointer ${selectedEmployeeId === employee.id ? "border-[#13476D] bg-[#e6f7ff]" : ""}`}
                                    onClick={() => handleEmployeeSelect(employee.id)}
                                >
                                    <List.Item.Meta
                                        avatar={<Avatar src={employee.imag || "/default-avatar.png"} />}
                                        title={employee.name}
                                        description={employee.email}
                                    />
                                    {selectedEmployeeId === employee.id && <Text type="success">Selected</Text>}
                                </List.Item>
                            )}
                        />
                    ) : (
                        <Empty description="No employees found" />
                    )}
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default ShareArchiveFileToEmployee;
