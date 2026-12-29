import { Card, Form, Select, Space, Typography } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useFetchRoles from "../../hooks/roles/useFetchRoles";

const ManageRolePermissions = () => {
    const { data: rolesData, isLoading, error } = useFetchRoles();
    const [selectedGuard, setSelectedGuard] = useState<"admin" | "employee" | null>(null);
    const [selectedRole, setSelectedRole] = useState<string | undefined>(undefined);
    const [form] = Form.useForm();
    const navigate = useNavigate();
    return (
        <Space
            direction="vertical"
            size="large"
            style={{ width: "100%" }}
        >
            <Card
                title={
                    <Typography.Title
                        level={4}
                        style={{ margin: 0 }}
                    >
                        Manage Permissions for Role
                    </Typography.Title>
                }
                style={{
                    borderRadius: 12,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
            >
                <Form
                    form={form}
                    layout="vertical"
                >
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Form.Item
                            label="Select Guard"
                            required
                            className="font-bold"
                        >
                            <Select
                                className="font-normal"
                                placeholder="Select Guard"
                                value={selectedGuard ?? undefined}
                                onChange={(value) => {
                                    setSelectedGuard(value);
                                    setSelectedRole(undefined);
                                }}
                            >
                                {(rolesData ? [...new Set(rolesData.map((role) => role.guard_name))] : []).map((guard) => (
                                    <Select.Option
                                        key={guard}
                                        value={guard}
                                    >
                                        {guard.charAt(0).toUpperCase() + guard.slice(1)}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>

                        {selectedGuard && (
                            <Form.Item
                                label="Select Role"
                                required
                                className="font-bold"
                            >
                                <Select
                                    className="font-normal"
                                    placeholder="Select Role"
                                    value={selectedRole}
                                    onChange={(value) => setSelectedRole(value)}
                                    showSearch
                                    optionFilterProp="children"
                                    filterOption={(input, option) => String(option?.children).toLowerCase().includes(input.toLowerCase())}
                                >
                                    {(rolesData || [])
                                        .filter((role) => role.guard_name === selectedGuard)
                                        .map((role) => (
                                            <Select.Option
                                                key={role.id}
                                                value={role.id}
                                            >
                                                {role.name}
                                            </Select.Option>
                                        ))}
                                </Select>
                            </Form.Item>
                        )}
                    </div>
                </Form>
                {selectedGuard && selectedRole && (
                    <button
                        onClick={() => {
                            const selectedRoleObj = rolesData?.find((role) => role.id === Number(selectedRole) && role.guard_name === selectedGuard);
                            const currentAllowedPermissions = selectedRoleObj?.permissions || [];
                            navigate("PermissionSettings_role", {
                                state: {
                                    guard: selectedGuard,
                                    roleID: selectedRole,
                                    roleName: selectedRoleObj?.name,
                                    currentAllowedPermissions: currentAllowedPermissions.map((p: any) => (typeof p === "string" ? p : p.name)),
                                },
                            });
                        }}
                        className="rounded-md bg-[#13476D] p-3 font-bold text-white"
                    >
                        Click to set permissions
                    </button>
                )}
            </Card>
        </Space>
    );
};

export default ManageRolePermissions;
