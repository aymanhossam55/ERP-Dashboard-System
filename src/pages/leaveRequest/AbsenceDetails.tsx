import { Card, Descriptions, Spin, Typography } from "antd";
import { useParams } from "react-router-dom";
import useFetchAbsenceDetails from "../../hooks/LeaveRequest/AbsenceDetails";

const { Title, Text, Link } = Typography;

const AbsenceDetails = () => {
    const { id } = useParams();
    const numericId = Number(id);
    const { data, isLoading, isError } = useFetchAbsenceDetails(numericId);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Spin size="large" />
            </div>
        );
    }

    if (isError || !data?.data) {
        return <Text type="danger">Failed to load absence details.</Text>;
    }

    const absence = data.data;

    return (
        <div className="mx-auto my-8 px-4">
            <Card bordered className="shadow-md">
                <Title level={4}>Absence Request #{absence.id}</Title>
                <Descriptions
                    bordered
                    column={1}
                    size="middle"
                    labelStyle={{ width: 200, fontWeight: 500 }}
                >
                    <Descriptions.Item label="Employee">{absence.employee}</Descriptions.Item>
                    <Descriptions.Item label="Email">{absence.email}</Descriptions.Item>
                    <Descriptions.Item label="Manager">{absence.manager}</Descriptions.Item>
                    <Descriptions.Item label="Start Date">{absence.start_date}</Descriptions.Item>
                    <Descriptions.Item label="End Date">{absence.end_date}</Descriptions.Item>
                    <Descriptions.Item label="Type">{absence.type}</Descriptions.Item>
                    <Descriptions.Item label="Status">
                        <Text type={
                            absence.status === "approved"
                                ? "success"
                                : absence.status === "rejected"
                                ? "danger"
                                : "warning"
                        }>
                            {absence.status.toUpperCase()}
                        </Text>
                    </Descriptions.Item>
                    {absence.status === "rejected" && (
                        <Descriptions.Item label="Reject Reason">
                            {absence.reject_reason}
                        </Descriptions.Item>
                    )}
                    <Descriptions.Item label="Reason">{absence.reason}</Descriptions.Item>
                    {absence.attachments && (
                        <Descriptions.Item label="Attachments">
                            <Link href={absence.attachments} target="_blank">
                                View Attachment
                            </Link>
                        </Descriptions.Item>
                    )}
                </Descriptions>
            </Card>
        </div>
    );
};

export default AbsenceDetails;