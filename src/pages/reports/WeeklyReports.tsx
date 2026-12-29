import { Button, Form, Input, Select, message } from "antd";
import useFetchDepartments from "../../hooks/departments/AllDepartment";
import useCreateWeeklyReport from "../../hooks/reports/createWeeklyReport";
import { toast } from "react-toastify";

const { Option } = Select;
const { TextArea } = Input;

const WeeklyReports = () => {
    const { data } = useFetchDepartments();
    const [form] = Form.useForm();
    const { mutate, isPending } = useCreateWeeklyReport();

    const handleSubmit = async () => {
        const values = await form.validateFields();
        mutate(values, {
            onSuccess: () => {
                toast.success("Report submitted successfully", { position: "top-center" });
                form.resetFields();
            },
            onError: (error: any) => {
                toast.error("Failed to submit report", { position: "top-center" });
            },
        });
    };

    return (
        <div className="rounded-md bg-white p-6 shadow">
            <h2 className="mb-4 text-xl font-semibold text-[#13476D]">Weekly Work Report</h2>

            <Form
                form={form}
                layout="vertical"
                className="rounded-md border bg-gray-50 p-6"
            >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Form.Item
                        label={<span style={{ fontWeight: "bold" }}>Department Name*</span>}
                        name="department_name"
                        rules={[{ required: true, message: "Please select a department" }]}
                    >
                        <Select
                            placeholder="Select Department"
                            loading={!data}
                        >
                            {data?.map((dept) => (
                                <Option
                                    key={dept.id}
                                    value={dept.name.en}
                                >
                                    {dept.name.en}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label={<span style={{ fontWeight: "bold" }}>Department Manager Name*</span>}
                        name="manager_name"
                        rules={[{ required: true, message: "Please enter manager name" }]}
                    >
                        <Input placeholder="Enter Manager Name" />
                    </Form.Item>
                </div>

                <Form.Item
                    label={<span style={{ fontWeight: "bold" }}>Weekly Work Status Summary*</span>}
                    name="weekly_summary"
                    rules={[{ required: true, message: "Please enter status summary" }]}
                >
                    <TextArea
                        rows={4}
                        placeholder="Write the weekly status summary..."
                        style={{ resize: "both" }}
                    />
                </Form.Item>

                <Form.Item
                    label={<span style={{ fontWeight: "bold" }}>Challenges</span>}
                    name="challenges"
                    rules={[{ required: true, message: "Please enter Challenges" }]}
                >
                    <TextArea
                        rows={3}
                        placeholder="List any challenges faced this week..."
                        style={{ resize: "both" }}
                    />
                </Form.Item>

                <Form.Item
                    label={<span style={{ fontWeight: "bold" }}>Plans for Next Week</span>}
                    name="next_week_plan"
                    rules={[{ required: true, message: "Please enter Plans for Next Week" }]}
                >
                    <TextArea
                        rows={3}
                        placeholder="Outline your plans for next week..."
                        style={{ resize: "both" }}
                    />
                </Form.Item>

                <Form.Item
                    label={<span style={{ fontWeight: "bold" }}>Special Needs</span>}
                    name="special_needs"
                    rules={[{ required: true, message: "Please enter Special Needs" }]}
                >
                    <TextArea
                        rows={3}
                        placeholder="Mention any special needs or support required..."
                        style={{ resize: "both" }}
                    />
                </Form.Item>

                <div className="flex justify-end">
                    <Button
                        type="primary"
                        className="bg-[#13476D]"
                        onClick={handleSubmit}
                    >
                        Send
                    </Button>
                </div>
            </Form>
        </div>
    );
};

export default WeeklyReports;
