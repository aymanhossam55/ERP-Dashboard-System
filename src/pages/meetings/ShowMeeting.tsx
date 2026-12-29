// pages/meetings/MeetingByStartTime.tsx

import { useParams } from "react-router";
import useFetchMeetings from "../../hooks/meetings/useFetchMeetings";
import { Card, Spin, Tag, Typography, Empty, Descriptions } from "antd";
import { CalendarOutlined, LinkOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

const { Title, Paragraph, Text, Link } = Typography;

const ShowMeeting = () => {
    const { start_time } = useParams<{ start_time: string }>();
    const { data, isLoading, isError } = useFetchMeetings(start_time);

    const meetings = data?.meetings || [];
    const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    if (isLoading) {
        return (
            <Spin
                className="m-auto mt-20 block"
                size="large"
            />
        );
    }

    if (isError || meetings.length === 0) {
        return (
            <Empty
                description="No Meetings Found"
                className="mt-20"
            />
        );
    }

    return (
        <div className="w-full p-6">
            <div className="mb-8">
                <Title
                    level={2}
                    className="flex items-center gap-2"
                >
                    <CalendarOutlined style={{ color: "#1677ff" }} />
                    Meetings on {start_time}
                </Title>
                <Text type="secondary">Timezone: {userTimeZone}</Text>
            </div>

            {meetings.map((meeting) => {
                const startDate = dayjs.utc(meeting.start_time).tz(userTimeZone).format("YYYY-MM-DD");
                const startTime = dayjs.utc(meeting.start_time).tz(userTimeZone).format("hh:mm A");
                const endDate = dayjs.utc(meeting.end_time).tz(userTimeZone).format("YYYY-MM-DD");
                const endTime = dayjs.utc(meeting.end_time).tz(userTimeZone).format("hh:mm A");

                return (
                    <Card
                        key={meeting.id}
                        title={
                            <div className="flex flex-col">
                                <span className="text-lg font-semibold">{meeting.title}</span>
                                <span className="text-sm text-gray-500">Organizer: {meeting.organizer.name}</span>
                            </div>
                        }
                        className="mb-6 rounded-xl border border-neutral-200 shadow-md"
                    >
                        <Descriptions
                            column={2}
                            styles={{
                                label: { fontWeight: 600 },
                                content: { whiteSpace: "pre-line" },
                            }}
                        >
                            {/* Description (takes full row) */}
                            <Descriptions.Item
                                label="Description"
                                span={2}
                            >
                                <Paragraph>{meeting.description}</Paragraph>
                            </Descriptions.Item>

                            {/* Start/End Date & Time */}
                            <Descriptions.Item label={`Start Date (${userTimeZone})`}>{startDate}</Descriptions.Item>
                            <Descriptions.Item label="Start Time">{startTime}</Descriptions.Item>

                            <Descriptions.Item label={`End Date (${userTimeZone})`}>{endDate}</Descriptions.Item>
                            <Descriptions.Item label="End Time">{endTime}</Descriptions.Item>

                            {/* Google Meet Link */}
                            <Descriptions.Item
                                label="Google Meet"
                                span={2}
                            >
                                <Link
                                    href={meeting.google_meet_link}
                                    target="_blank"
                                >
                                    <LinkOutlined /> Join Meeting
                                </Link>
                            </Descriptions.Item>

                            {/* Attendees */}
                            <Descriptions.Item
                                label="Attendees"
                                span={2}
                            >
                                <div className="mt-1 flex flex-wrap gap-2">
                                    {meeting.attendees.map((email, idx) => (
                                        <Tag
                                            key={idx}
                                            color="blue"
                                        >
                                            {email}
                                        </Tag>
                                    ))}
                                </div>
                            </Descriptions.Item>
                        </Descriptions>
                    </Card>
                );
            })}
        </div>
    );
};

export default ShowMeeting;
