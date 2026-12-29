import { Card, Typography, Select, Spin, Empty, Form, Button, Row, Col, Divider, Space } from "antd";
import { useState, useMemo } from "react";
import { debounce } from "lodash";
import { useNavigate } from "react-router-dom";
import useGetEmployee from "../../hooks/employees/useGetEmployee";
import { UserOutlined } from "@ant-design/icons";
import useAssignRole from "../../hooks/roles/AssignRoles";
import Loader from "./Loader";
import useFetchRoles from "../../hooks/roles/useFetchRoles";

const { Title, Text } = Typography;
const PRIMARY_COLOR = "#13476D";

const ManageSpecificEmployeePermissions = () => {
    const [searchValue, setSearchValue] = useState("");
    const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
    const [assignType, setAssignType] = useState<"Assign_Role" | "Assign_Permissions" | undefined>(undefined);
    const { mutate, isPending, isError, error } = useAssignRole();
    const { data: RolesData } = useFetchRoles();
    const navigate = useNavigate();

    const { data, isLoading } = useGetEmployee(searchValue);
    const employees = data?.data || [];

    const debounceSearch = useMemo(() => debounce((value: string) => setSearchValue(value), 500), []);
    const handleSearch = (value: string) => debounceSearch(value);

    const handleAssignRole = (values: { role: string }) => {
        mutate({ id: selectedEmployee.id, NewRole: values.role });
    };

    return (
        <>
            {isPending && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100/80 bg-opacity-50">
                    <Loader />
                </div>
            )}

            <Card
                className="rounded-xl shadow-md"
                styles={{ body: { padding: 32 } }}
            >
                <Title
                    level={4}
                    style={{ color: PRIMARY_COLOR, marginBottom: 24 }}
                >
                    Manage Employee Permissions
                </Title>

                {/* Step 1: Search */}
                <Form layout="vertical">
                    <Form.Item
                        label={<Text className="font-semibold">Search & Select Employee</Text>}
                        name="employee"
                    >
                        <Select
                            showSearch
                            placeholder="Type employee name or email"
                            size="large"
                            onSearch={handleSearch}
                            loading={isLoading}
                            filterOption={false}
                            notFoundContent={isLoading ? <Spin size="small" /> : <Empty />}
                            onChange={(id) => {
                                const emp = employees.find((e) => e.id === id);
                                setSelectedEmployee(emp || null);
                                setAssignType(undefined);
                            }}
                            optionLabelProp="label"
                        >
                            {employees.map((emp) => (
                                <Select.Option
                                    key={emp.id}
                                    value={emp.id}
                                    label={emp.name}
                                >
                                    <div>
                                        <Text strong>{emp.name}</Text>
                                        <br />
                                        <Text type="secondary">{emp.email}</Text>
                                    </div>
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Form>

                {/* Step 2: Employee Details */}
                {selectedEmployee && (
                    <Card
                        type="inner"
                        className="mt-6 rounded-lg border border-gray-200 bg-gray-50 shadow-sm"
                        styles={{ body: { padding: 24 } }}
                    >
                        <Row
                            align="middle"
                            justify="space-between"
                        >
                            <Col>
                                <div className="flex items-center gap-3">
                                    <div className="rounded-full border border-gray-300 bg-white p-3">
                                        <UserOutlined style={{ fontSize: 24, color: PRIMARY_COLOR }} />
                                    </div>
                                    <div>
                                        <Text
                                            strong
                                            className="text-lg"
                                        >
                                            {selectedEmployee.name}
                                        </Text>
                                        <br />
                                        <Text type="secondary">Employee ID: {selectedEmployee.id}</Text>
                                    </div>
                                </div>
                            </Col>

                            <Col>
                                <Space>
                                    <Button
                                        onClick={() => setAssignType("Assign_Role")}
                                        className={`rounded-md border px-5 py-2 transition-all duration-300 hover:shadow-md ${
                                            assignType === "Assign_Role"
                                                ? "border-[#13476D] bg-[#13476D] text-white"
                                                : "border-[#13476D] bg-white text-[#13476D]"
                                        } `}
                                    >
                                        Assign Role
                                    </Button>
                                    {selectedEmployee.roles.length > 0 && (
                                        <Button
                                            onClick={() => {
                                                setAssignType("Assign_Permissions");
                                                navigate("/roles_permissions/PermissionSettings_employee", {
                                                    state: {
                                                        selectedEmployee_ID: selectedEmployee.id,
                                                        selectedEmployee_Permissions: selectedEmployee.permissions,
                                                        guard_name: selectedEmployee.roles[0].includes("admin") ? "admin" : "employee",
                                                    },
                                                });
                                            }}
                                            className={`rounded-md border px-5 py-2 transition-all duration-300 hover:shadow-md ${
                                                assignType === "Assign_Permissions"
                                                    ? "border-[#13476D] bg-[#13476D] text-white"
                                                    : "border-[#13476D] bg-white text-[#13476D]"
                                            } `}
                                        >
                                            Assign Permissions
                                        </Button>
                                    )}
                                </Space>
                            </Col>
                        </Row>

                        {/* Assign Role Section */}
                        {assignType === "Assign_Role" && (
                            <Form
                                layout="vertical"
                                onFinish={handleAssignRole}
                                className="mt-6 max-w-md"
                            >
                                <Divider />
                                <Form.Item
                                    label="Select Role"
                                    name="role"
                                    rules={[{ required: true, message: "* Please choose a role." }]}
                                >
                                    <Select
                                        placeholder="Choose a role"
                                        size="large"
                                        loading={!RolesData}
                                        notFoundContent={<Empty />}
                                    >
                                        {RolesData?.map((role: any) => (
                                            <Select.Option
                                                key={role.id}
                                                value={role.name}
                                            >
                                                {role.name}
                                            </Select.Option>
                                        ))}
                                    </Select>
                                </Form.Item>

                                <Form.Item>
                                    <Button
                                        htmlType="submit"
                                        size="middle"
                                        className="mt-2 border-[#13476D] bg-[#13476D] text-white transition-all duration-300 hover:shadow-lg"
                                    >
                                        Confirm Role Assignment
                                    </Button>
                                </Form.Item>
                            </Form>
                        )}
                        {isError && <div className="w-full rounded-lg bg-red-200 p-3 text-center text-red-900">{error?.message}</div>}
                    </Card>
                )}
            </Card>
        </>
    );
};

export default ManageSpecificEmployeePermissions;
