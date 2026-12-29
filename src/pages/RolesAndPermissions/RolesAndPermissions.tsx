import { useState } from "react";
import { Button, Card, Col, Row, Typography } from "antd";
import { SafetyOutlined, TeamOutlined, UserOutlined } from "@ant-design/icons";
import ManageRolePermissions from "../../components/reuse/ManageRolePermissions";
import ManageSpecificEmployeePermissions from "../../components/reuse/ManageSpecificEmployeePermissions";
const { Title, Text } = Typography;

const RolesAndPermissions = () => {
    const [selectedType, setSelectedType] = useState<"employee" | "role" | "admin" | undefined>(undefined);

    return (
        <Card
            styles={{
                body: { padding: 24, backgroundColor: "#fff", borderRadius: 12 },
            }}
        >
            <Title
                level={3}
                style={{ marginBottom: 24 }}
            >
                <SafetyOutlined className="mr-2" />
                Manage Roles and Permissions
            </Title>

            <Row gutter={16}>
                <Col span={12}>
                    <Card
                        hoverable
                        onClick={() => setSelectedType("role")}
                        style={{
                            borderColor: selectedType === "role" ? "#13476D" : "#E0F0FF",
                            backgroundColor: selectedType === "role" ? "#13476D" : "#E0F0FF",
                            textAlign: "center",
                            cursor: "pointer",
                            width: "100%", // make sure it stretches full column
                        }}
                    >
                        <TeamOutlined
                            style={{
                                fontSize: 32,
                                marginBottom: 12,
                                color: selectedType === "role" ? "#FFFFFF" : "#13476D",
                            }}
                        />
                        <Title
                            level={5}
                            style={{ color: selectedType === "role" ? "#FFFFFF" : "#13476D" }}
                        >
                            Permissions for Roles
                        </Title>
                        <Text style={{ color: selectedType === "role" ? "#FFFFFF" : "#13476D" }}>Assign and modify permissions by role</Text>
                    </Card>
                </Col>

                <Col span={12}>
                    <Card
                        hoverable
                        onClick={() => setSelectedType("employee")}
                        style={{
                            borderColor: selectedType === "employee" ? "#13476D" : "#E0F0FF",
                            backgroundColor: selectedType === "employee" ? "#13476D" : "#E0F0FF",
                            textAlign: "center",
                            cursor: "pointer",
                            width: "100%", // same here
                        }}
                    >
                        <UserOutlined
                            style={{
                                fontSize: 32,
                                marginBottom: 12,
                                color: selectedType === "employee" ? "#FFFFFF" : "#13476D",
                            }}
                        />
                        <Title
                            level={5}
                            style={{
                                color: selectedType === "employee" ? "#FFFFFF" : "#13476D",
                            }}
                        >
                            Permissions for Employees
                        </Title>
                        <Text
                            style={{
                                color: selectedType === "employee" ? "#FFFFFF" : "#13476D",
                            }}
                        >
                            Customize permissions per user
                        </Text>
                    </Card>
                </Col>
            </Row>

            <div className="mt-10">
                {selectedType === "role" && <ManageRolePermissions />}
                {selectedType === "employee" && <ManageSpecificEmployeePermissions />}
                {!selectedType && (
                    <Card
                        style={{ textAlign: "center", marginTop: 40 }}
                        type="inner"
                    >
                        <Text type="secondary">Please select an option to manage permissions.</Text>
                    </Card>
                )}
            </div>
        </Card>
    );
};

export default RolesAndPermissions;
