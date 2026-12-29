import { Avatar, Card, Descriptions, Divider, List, Tag, Typography } from "antd";
import { useAuthStore } from "../../Store/authStore";
import { MailOutlined, SafetyCertificateOutlined, UserOutlined } from "@ant-design/icons";

const profile = () => {
    const { user } = useAuthStore();
    return (
        <div className="mx-auto p-8">
            <Card
                hoverable
                style={{ boxShadow: "0 4px 14px rgba(0,0,0,0.1)", cursor: "default" }}
            >
                <div className="flex flex-col items-center gap-4 text-center">
                    <Avatar
                        size={100}
                        src={user?.imag || null}
                        icon={!user?.imag ? <UserOutlined /> : undefined}
                        style={{ backgroundColor: "#13476D" }}
                    />
                    <Typography.Title
                        level={3}
                        style={{ marginBottom: 0 }}
                    >
                        {user?.name}
                    </Typography.Title>
                    <Typography.Text type="secondary">
                        <MailOutlined /> {user?.email}
                    </Typography.Text>
                    {user?.role && (
                        <Tag
                            color="purple"
                            icon={<SafetyCertificateOutlined />}
                            style={{ marginTop: 8 }}
                        >
                            {user.role.toUpperCase()}
                        </Tag>
                    )}
                </div>

                <Divider />

                <Descriptions
                    title="Basic Information"
                    column={1}
                    layout="horizontal"
                    bordered
                    size="middle"
                    styles={{ label: { fontWeight: 600, width: "200px" } }}
                >
                    <Descriptions.Item label="Full Name">{user?.name}</Descriptions.Item>
                    <Descriptions.Item label="Email">{user?.email}</Descriptions.Item>
                    <Descriptions.Item label="Role">{user?.role}</Descriptions.Item>
                </Descriptions>

                <Divider />

                <Typography.Title
                    level={4}
                    className="m-0"
                >
                    Permissions
                </Typography.Title>

                <List
                    className="cursor-default"
                    size="small"
                    bordered
                    grid={{ gutter: 8, column: 2 }}
                    dataSource={user?.permissions}
                    style={{ maxHeight: 400, overflowX: "hidden" }}
                    renderItem={(permission) => (
                        <List.Item>
                            <Tag
                                color="green"
                                style={{ whiteSpace: "normal", wordBreak: "break-word" }}
                            >
                                {permission}
                            </Tag>
                        </List.Item>
                    )}
                />
            </Card>
        </div>
    );
};

export default profile;
