import { useParams } from "react-router-dom";
import { Card, Descriptions, Spin, Typography, Divider, Tag, Avatar, List } from "antd";
import useFetchTaskDetails from "../../hooks/tasks/TaskDetails";

const { Title, Text } = Typography;

const TaskDetails = () => {
    const { id } = useParams();
    const { data, isLoading, error } = useFetchTaskDetails(Number(id));

    if (isLoading) return <Spin tip="Loading task details..." />;
    if (error || !data) return <Text type="danger">Failed to load task details.</Text>;

    const task = data.data;
    const project = task.project;
    const client = project.client;

    return (
        <div style={{ padding: 24 }}>
            {/* Task Info */}
            <Card bordered title={`Task: ${task.name}`}>
                <Descriptions column={2} bordered size="small">
                    <Descriptions.Item label="Start Date">{task.start_date}</Descriptions.Item>
                    <Descriptions.Item label="Deadline">{task.deadline}</Descriptions.Item>
                    <Descriptions.Item label="Status">
                        <Tag color={task.status === "completed" ? "green" : task.status === "in_progress" ? "blue" : "orange"}>
                            {task.status}
                        </Tag>
                    </Descriptions.Item>
                    <Descriptions.Item label="Notes">{task.notes || "N/A"}</Descriptions.Item>
                    <Descriptions.Item label="Details" span={2}>
                        {task.details || "No additional details provided."}
                    </Descriptions.Item>
                </Descriptions>

                <Divider />

                {/* Employees Assigned to Task */}
                <Title level={5}>Task Employees</Title>
                {task.employees.length > 0 ? (
                    <ul>
                        {task.employees.map((emp) => (
                            <li key={emp.id}>{emp.name}</li>
                        ))}
                    </ul>
                ) : (
                    <Text type="secondary">No employees assigned to this task.</Text>
                )}

                <Divider />

                {/* Task Files */}
                <Title level={5}>Files</Title>
                {task.files.length > 0 ? (
                    <ul>
                        {task.files.map((fileUrl, idx) => (
                            <li key={idx}>
                                <a href={fileUrl} target="_blank" rel="noopener noreferrer">
                                    File {idx + 1}
                                </a>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <Text type="secondary">No files uploaded.</Text>
                )}
            </Card>

            <Divider />

            {/* Project Info */}
            <Card title={`Project: ${project.name}`} style={{ marginTop: 24 }}>
                <Descriptions column={2} bordered size="small">
                    <Descriptions.Item label="Start Date">{project.start_date}</Descriptions.Item>
                    <Descriptions.Item label="Deadline">{project.deadline}</Descriptions.Item>
                    <Descriptions.Item label="Status">
                        <Tag color={project.status === "completed" ? "green" : "orange"}>{project.status}</Tag>
                    </Descriptions.Item>
                </Descriptions>

                <Divider />

                {/* Project Employees */}
                <Title level={5}>Project Employees</Title>
                {project.employees.length > 0 ? (
                    <ul>
                        {project.employees.map((emp) => (
                            <li key={emp.id}>{emp.name}</li>
                        ))}
                    </ul>
                ) : (
                    <Text type="secondary">No employees assigned to this project.</Text>
                )}
            </Card>

            <Divider />

            {/* Client Info */}
            <Card title={`Client: ${client.name}`} style={{ marginTop: 24 }}>
                <Descriptions column={2} bordered size="small">
                    <Descriptions.Item label="Email">{client.email}</Descriptions.Item>
                    <Descriptions.Item label="Phone">{client.phone}</Descriptions.Item>
                    <Descriptions.Item label="Gender">{client.gender}</Descriptions.Item>
                    <Descriptions.Item label="Country">{client.country}</Descriptions.Item>
                    <Descriptions.Item label="Type">{client.type}</Descriptions.Item>
                    <Descriptions.Item label="Profile">
                        <Avatar src={client.image} size="large" />
                    </Descriptions.Item>
                </Descriptions>
            </Card>

            <Divider />

            {/* Other Tasks in Project */}
            <Card title="Other Tasks in this Project" style={{ marginTop: 24 }}>
                <List
                    itemLayout="horizontal"
                    dataSource={project.tasks}
                    renderItem={(item) => (
                        <List.Item>
                            <List.Item.Meta
                                title={<Text strong>{item.name}</Text>}
                                description={
                                    <>
                                        <Text>Status: </Text>
                                        <Tag
                                            color={
                                                item.status === "completed"
                                                    ? "green"
                                                    : item.status === "in_progress"
                                                        ? "blue"
                                                        : "orange"
                                            }
                                        >
                                            {item.status}
                                        </Tag>
                                        <br />
                                        <Text>
                                            From: {item.start_date} → To: {item.deadline}
                                        </Text>
                                    </>
                                }
                            />
                        </List.Item>
                    )}
                />
            </Card>
        </div>
    );
};

export default TaskDetails;