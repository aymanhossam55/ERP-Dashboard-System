import { Card, Descriptions, Spin, Typography } from "antd";
import { useParams } from "react-router-dom";
import useFetchPermissionDetails from "../../hooks/Permission/AskingPermissionDetails";

const { Title, Text } = Typography;

/**
 * Permission Details page — UI only (logic unchanged)
 * ---------------------------------------------------
 * ✦ Consistent card layout with soft shadow & rounded corners
 * ✦ Label styling matches rest of the app (font‑medium, main color)
 * ✦ Responsive padding / spacing
 * ✦ Centered loading & error states
 */
const PermissionDetails = () => {
    const { id } = useParams();
    const numericId = Number(id);
    const { data, isLoading, isError } = useFetchPermissionDetails(numericId);

    if (isLoading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Spin size="large" />
            </div>
        );
    }

    if (isError || !data?.data) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Text type="danger">Failed to load permission details.</Text>
            </div>
        );
    }

    const permission = data.data;

    return (
        <section className="mx-auto my-10 w-full px-4">
            <Card
                bodyStyle={{ padding: "2rem" }}
                className="rounded-2xl border border-gray-100 shadow-lg dark:border-gray-700"
            >
                <header className="mb-6 flex items-center justify-between gap-2">
                    <Title
                        level={4}
                        className="!mb-0 text-[#13476D]"
                    >
                        Permission Request #{permission.id}
                    </Title>
                </header>

                <Descriptions
                    bordered
                    column={1}
                    size="middle"
                    labelStyle={{ fontWeight: 500, color: "#13476D", width: "160px" }}
                    contentStyle={{ paddingInline: "1rem", paddingBlock: "0.75rem" }}
                >
                    <Descriptions.Item label="Employee">{permission.employee}</Descriptions.Item>
                    <Descriptions.Item label="Email">{permission.email}</Descriptions.Item>
                    <Descriptions.Item label="Manager">{permission.manager}</Descriptions.Item>
                    <Descriptions.Item label="Date">{permission.date}</Descriptions.Item>
                    <Descriptions.Item label="Time From">{permission.time_from}</Descriptions.Item>
                    <Descriptions.Item label="Time To">{permission.time_to}</Descriptions.Item>
                    <Descriptions.Item label="Status">
                        <span
                            className={
                                permission.status === "approved"
                                    ? "rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700"
                                    : permission.status === "rejected"
                                      ? "rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700"
                                      : "rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700"
                            }
                        >
                            {permission.status}
                        </span>
                    </Descriptions.Item>
                    {permission.status === "rejected" && <Descriptions.Item label="Reject Reason">{permission.reject_reason}</Descriptions.Item>}
                    <Descriptions.Item label="Reason">{permission.reason}</Descriptions.Item>
                    {permission.attachments && (
                        <Descriptions.Item label="Attachment">
                            <a
                                href={permission.attachments}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#13476D] underline hover:text-[#0f3b59]"
                            >
                                View Attachment
                            </a>
                        </Descriptions.Item>
                    )}
                </Descriptions>
            </Card>
        </section>
    );
};

export default PermissionDetails;
