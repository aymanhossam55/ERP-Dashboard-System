import React, { useMemo, useState } from "react";
import { Form, Input, Button, DatePicker, Select, Typography, Spin, Empty, Card, Row, Col } from "antd";
import { CalendarOutlined, TeamOutlined, FileTextOutlined, ClockCircleOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import useGetEmployee from "../../hooks/employees/useGetEmployee";
import { debounce } from "lodash";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);

import useCreateMeeting from "../../hooks/meetings/useCreateMeeting";
import Loader from "../../components/reuse/Loader";

const { Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const CreateMeetings: React.FC = () => {
    const [form] = Form.useForm();
    const [searchValue, setSearchValue] = useState("");
    const [selectedEmployees, setSelectedEmployees] = useState<any[]>([]);

    const { mutate: creatingMeetingMutate, isPending: createMeetingLoadState, isError, error } = useCreateMeeting();

    const { data, isLoading } = useGetEmployee(searchValue);
    const employees = data?.data || [];

    const debounceSearch = useMemo(() => debounce((value: string) => setSearchValue(value), 500), []);

    const handleSearch = (value: string) => debounceSearch(value);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();

            const formattedData = {
                ...values,
                start_time: dayjs(values.start_time).utc().format("YYYY-MM-DDTHH:mm:ss[Z]"),
                end_time: dayjs(values.end_time).utc().format("YYYY-MM-DDTHH:mm:ss[Z]"),
                attendees: selectedEmployees.map((emp) => emp.email),
            };
            creatingMeetingMutate(formattedData);
        } catch (err) {
            console.error("Validation failed:", err);
        }
    };

    const handleRemoveAttendee = (id: number) => {
        setSelectedEmployees((prev) => prev.filter((emp) => emp.id !== id));
    };

    return (
        <div className="min-h-screen p-6">
            <div className="mx-auto">
                {/* Header Section */}
                <div className="mb-8 text-center">
                    <h1 className="mb-2 text-3xl font-bold text-gray-800">Schedule New Meeting</h1>
                    <p className="text-gray-600">Fill in the details below to create and schedule a new meeting</p>
                </div>

                <Card
                    className="relative overflow-hidden rounded-2xl border-0 shadow-2xl"
                    bodyStyle={{ padding: 0 }}
                >
                    {/* Loading Overlay */}
                    {createMeetingLoadState && (
                        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/90 backdrop-blur-sm">
                            <Loader />
                        </div>
                    )}

                    {/* Form Container */}
                    <div className="bg-white p-8">
                        <Form
                            form={form}
                            layout="vertical"
                            className="space-y-6"
                        >
                            {/* Meeting Basic Info Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <CalendarOutlined className="text-blue-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Meeting Information</h3>
                                </div>

                                <Row gutter={24}>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label={<span className="font-medium text-gray-700">Meeting Title</span>}
                                            name="title"
                                            rules={[{ required: true, message: "Please enter a meeting title" }]}
                                        >
                                            <Input
                                                placeholder="Enter meeting title"
                                                size="large"
                                                className="rounded-lg"
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label={<span className="font-medium text-gray-700">Description</span>}
                                            name="description"
                                            rules={[{ required: true, message: "Please enter a description" }]}
                                        >
                                            <TextArea
                                                placeholder="Enter meeting description"
                                                rows={2}
                                                className="rounded-lg"
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </div>

                            {/* Meeting Schedule Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <ClockCircleOutlined className="text-orange-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Meeting Schedule</h3>
                                </div>

                                <Row gutter={24}>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label={<span className="font-medium text-gray-700">Start Time</span>}
                                            name="start_time"
                                            rules={[{ required: true, message: "Please select start time" }]}
                                        >
                                            <DatePicker
                                                showTime={{ use12Hours: true, format: "hh:mm A" }}
                                                format="YYYY-MM-DD hh:mm A"
                                                size="large"
                                                className="w-full rounded-lg"
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col
                                        xs={24}
                                        md={12}
                                    >
                                        <Form.Item
                                            label={<span className="font-medium text-gray-700">End Time</span>}
                                            name="end_time"
                                            rules={[{ required: true, message: "Please select end time" }]}
                                        >
                                            <DatePicker
                                                showTime={{ use12Hours: true, format: "hh:mm A" }}
                                                format="YYYY-MM-DD hh:mm A"
                                                size="large"
                                                className="w-full rounded-lg"
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </div>

                            {/* Attendees Section */}
                            <div className="rounded-xl">
                                <div className="mb-4 flex items-center gap-2">
                                    <TeamOutlined className="text-green-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">Meeting Attendees</h3>
                                </div>

                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Select Attendees</span>}
                                    name="attendees"
                                    rules={[{ required: true, message: "Please select attendees" }]}
                                >
                                    <Select
                                        mode="tags"
                                        showSearch
                                        placeholder="Type employee name or email to search"
                                        size="large"
                                        className="rounded-lg"
                                        onSearch={handleSearch}
                                        loading={isLoading}
                                        filterOption={false}
                                        notFoundContent={isLoading ? <Spin size="small" /> : <Empty />}
                                        onChange={(values: any[]) => {
                                            const newSelected = values.map((val) => {
                                                if (typeof val === "string") {
                                                    const existing = employees.find((e) => e.email === val);
                                                    return existing ?? { id: val, name: val, email: val };
                                                } else {
                                                    const existing = employees.find((e) => e.id === val);
                                                    return existing ?? { id: val, name: val, email: val };
                                                }
                                            });

                                            setSelectedEmployees(newSelected);
                                            form.setFieldsValue({
                                                attendees: newSelected.map((emp) => emp.email),
                                            });
                                        }}
                                        value={selectedEmployees.map((emp) => emp.email)}
                                    >
                                        {employees.map((emp) => (
                                            <Option
                                                key={emp.id}
                                                value={emp.email}
                                            >
                                                <div className="py-1">
                                                    <Text
                                                        strong
                                                        className="block"
                                                    >
                                                        {emp.name}
                                                    </Text>
                                                    <Text
                                                        type="secondary"
                                                        className="text-sm"
                                                    >
                                                        {emp.email}
                                                    </Text>
                                                </div>
                                            </Option>
                                        ))}
                                    </Select>
                                </Form.Item>

                                {/* Selected attendees list */}
                                {selectedEmployees.length > 0 && (
                                    <div className="mt-6 rounded-xl bg-gray-50 p-4">
                                        <div className="mb-3 flex items-center gap-2">
                                            <TeamOutlined className="text-gray-600" />
                                            <Text
                                                strong
                                                className="text-gray-700"
                                            >
                                                Selected Attendees ({selectedEmployees.length})
                                            </Text>
                                        </div>
                                        <div className="space-y-2">
                                            {selectedEmployees.map((emp) => (
                                                <div
                                                    key={emp.id}
                                                    className="flex items-center justify-between rounded-lg border border-gray-100 bg-white p-3 shadow-sm"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                                                            <Text className="text-xs font-medium text-blue-600">
                                                                {emp.name.charAt(0).toUpperCase()}
                                                            </Text>
                                                        </div>
                                                        <div>
                                                            <Text
                                                                strong
                                                                className="block text-gray-800"
                                                            >
                                                                {emp.name}
                                                            </Text>
                                                            <Text
                                                                type="secondary"
                                                                className="text-sm"
                                                            >
                                                                {emp.email}
                                                            </Text>
                                                        </div>
                                                    </div>
                                                    <Button
                                                        type="text"
                                                        danger
                                                        size="small"
                                                        onClick={() => handleRemoveAttendee(emp.id)}
                                                        className="hover:bg-red-50"
                                                    >
                                                        Remove
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Submit Button */}
                            <div className="pt-6">
                                <Form.Item className="mb-0">
                                    <Button
                                        type="primary"
                                        size="large"
                                        onClick={handleSubmit}
                                        className="h-12 w-full transform rounded-xl border-0 bg-[#13476D] font-semibold text-white shadow-lg transition-all duration-200 hover:bg-[#0F3C5B]"
                                    >
                                        Create Meeting
                                    </Button>
                                </Form.Item>
                            </div>
                        </Form>

                        {/* Error Message */}
                        {isError && (
                            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                                <div className="font-medium text-red-800">
                                    {error?.response?.data.message || "An error occurred while creating the meeting"}
                                </div>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default CreateMeetings;
