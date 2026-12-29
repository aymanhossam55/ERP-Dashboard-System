import React, { useEffect } from "react";
import { Card, Form, Input, DatePicker, Select, Button, Upload, message, Spin } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useParams } from "react-router-dom";
import dayjs from "dayjs";
import useFetchTaskDetails from "../../hooks/tasks/TaskDetails";
import useUpdateTask from "../../hooks/tasks/UpdateTask";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const { TextArea } = Input;
const { Option } = Select;

const UpdateTask = () => {
    const { id } = useParams();
    const taskId = Number(id);
    const [form] = Form.useForm();

    const { data, isLoading } = useFetchTaskDetails(taskId);
    const { mutate } = useUpdateTask();

    const navigate = useNavigate();

    useEffect(() => {
        if (data) {
            const task = data.data;
            form.setFieldsValue({
                name: task.name,
                start_date: dayjs(task.start_date),
                deadline: dayjs(task.deadline),
                notes: task.notes,
                details: task.details,
                employees: task.employees.map((emp) => emp.id),
                status: task.status,
            });
        }
    }, [data, form]);

    const onFinish = (values: any) => {
        const payload = {
            ...values,
            start_date: values.start_date.format("YYYY-MM-DD"),
            deadline: values.deadline.format("YYYY-MM-DD"),
            files: values.files?.fileList?.map((file: any) => file.originFileObj),
        };

        mutate(
            { id: taskId, payload },
            {
                onSuccess: () => {
                    toast.success("Task updated successfully", { position: "top-center" });
                    navigate("/task");
                },
                onError: () => {
                    toast.error("Failed to update task", { position: "top-center" });
                },
            },
        );
    };

    if (isLoading) return <Spin tip="Loading task details..." />;

    return (
        <div style={{ padding: 24 }}>
            <Card
                title="Update Task"
                bordered
            >
                <Form
                    layout="vertical"
                    form={form}
                    onFinish={onFinish}
                >
                    <Form.Item
                        name="name"
                        label="Task Name"
                        rules={[{ required: true }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="start_date"
                        label="Start Date"
                        rules={[{ required: true }]}
                    >
                        <DatePicker style={{ width: "100%" }} />
                    </Form.Item>

                    <Form.Item
                        name="deadline"
                        label="Deadline"
                        rules={[{ required: true }]}
                    >
                        <DatePicker style={{ width: "100%" }} />
                    </Form.Item>

                    <Form.Item
                        name="status"
                        label="Status"
                        rules={[{ required: true }]}
                    >
                        <Select>
                            <Option value="pending">Pending</Option>
                            <Option value="in_progress">In Progress</Option>
                            <Option value="completed">Completed</Option>
                            <Option value="canceled">Cancelled</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="employees"
                        label="Employees"
                    >
                        <Select
                            mode="multiple"
                            placeholder="Select employees"
                        >
                            {(data?.data?.project?.employees || []).map((emp) => (
                                <Option
                                    key={emp.id}
                                    value={emp.id}
                                >
                                    {emp.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="notes"
                        label="Notes"
                    >
                        <TextArea rows={3} />
                    </Form.Item>

                    <Form.Item
                        name="details"
                        label="Details"
                    >
                        <TextArea rows={3} />
                    </Form.Item>

                    <Form.Item
                        name="files"
                        label="Upload Files"
                    >
                        <Upload
                            multiple
                            beforeUpload={() => false}
                        >
                            <Button icon={<UploadOutlined />}>Select Files</Button>
                        </Upload>
                    </Form.Item>

                    <Form.Item>
                        <Button
                            type="primary"
                            className="bg-[#13476D]"
                            htmlType="submit"
                        >
                            Update Task
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default UpdateTask;
