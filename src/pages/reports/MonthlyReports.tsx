import React from "react";
import { Form, Input, Button, Select } from "antd";
import useFetchDepartments from "../../hooks/departments/AllDepartment";
import useCreateMonthlyReport from "../../hooks/reports/createMonthlyReports";

const { Option } = Select;
const { TextArea } = Input;

const MonthlyReports: React.FC = () => {
    const [form] = Form.useForm();
    const { data: departments, isLoading } = useFetchDepartments();
    const { mutate, isPending: isSubmitting } = useCreateMonthlyReport();

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();

            const payload = {
                department_name: values.department,
                manager_name: values.managerName,
                major_achievements: values.achievements,
                kpis: values.kpis,
                repeated_challenges: values.challenges,
                lessons_learned: values.lessons,
                next_plans: values.plans,
            };

            mutate(payload, {
                onSuccess: () => {
                    form.resetFields();
                },
            });
        } catch (error) {
            console.error("Validation Failed:", error);
        }
    };

    return (
        <div className="rounded-md bg-white p-6 shadow">
            <h2 className="mb-4 text-xl font-semibold text-[#13476D]">Monthly Work Report</h2>

            <Form
                form={form}
                layout="vertical"
                className="rounded-md border bg-gray-50 p-6"
            >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Form.Item
                        label={<span style={{ fontWeight: "bold" }}>Department Name*</span>}
                        name="department"
                        rules={[{ required: true, message: "Please select a department" }]}
                    >
                        <Select
                            placeholder="Select Department"
                            loading={isLoading}
                        >
                            {departments?.map((dept: any) => (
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
                        name="managerName"
                        rules={[{ required: true, message: "Please enter manager name" }]}
                    >
                        <Input placeholder="Enter Manager Name" />
                    </Form.Item>
                </div>

                <Form.Item
                    label={<span style={{ fontWeight: "bold" }}>Major Achievements*</span>}
                    name="achievements"
                    rules={[{ required: true, message: "Please enter major achievements" }]}
                >
                    <TextArea
                        rows={3}
                        placeholder="Describe major achievements this month..."
                        style={{ resize: "both" }}
                    />
                </Form.Item>

                <Form.Item
                    label={<span style={{ fontWeight: "bold" }}>Key Performance Indicators*</span>}
                    name="kpis"
                    rules={[{ required: true, message: "Please enter KPIs" }]}
                >
                    <TextArea
                        rows={3}
                        placeholder="List KPIs and progress..."
                        style={{ resize: "both" }}
                    />
                </Form.Item>

                <Form.Item
                    label={<span style={{ fontWeight: "bold" }}>Recurring Challenges*</span>}
                    name="challenges"
                    rules={[{ required: true, message: "Please enter recurring challenges" }]}
                >
                    <TextArea
                        rows={3}
                        placeholder="List any ongoing challenges..."
                        style={{ resize: "both" }}
                    />
                </Form.Item>

                <Form.Item
                    label={<span style={{ fontWeight: "bold" }}>Learned Lessons*</span>}
                    name="lessons"
                    rules={[{ required: true, message: "Please enter learned lessons" }]}
                >
                    <TextArea
                        rows={3}
                        placeholder="Summarize key lessons learned..."
                        style={{ resize: "both" }}
                    />
                </Form.Item>

                <Form.Item
                    label={<span style={{ fontWeight: "bold" }}>Upcoming Plans and Improvements*</span>}
                    name="plans"
                    rules={[{ required: true, message: "Please enter upcoming plans" }]}
                >
                    <TextArea
                        rows={3}
                        placeholder="Outline next month's plans and improvements..."
                        style={{ resize: "both" }}
                    />
                </Form.Item>

                <div className="flex justify-end">
                    <Button
                        type="primary"
                        className="bg-[#13476D]"
                        onClick={handleSubmit}
                        loading={isSubmitting}
                    >
                        Send
                    </Button>
                </div>
            </Form>
        </div>
    );
};

export default MonthlyReports;
