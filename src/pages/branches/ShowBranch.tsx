// pages/branches/ShowBranch.tsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Descriptions, Card, Spin, Button, Typography, Space, Tag, Avatar, Divider } from "antd";
import {
    HomeOutlined,
    EnvironmentOutlined,
    CalendarOutlined,
    PhoneOutlined,
    MailOutlined,
    ArrowLeftOutlined,
    BankOutlined,
    GlobalOutlined,
    ClockCircleOutlined,
    TeamOutlined,
} from "@ant-design/icons";
import { RiArrowDropRightLine } from "react-icons/ri";
import useFetchBranch from "../../hooks/branches/useFetchBranch";

const { Title, Text, Paragraph } = Typography;

const ShowBranch: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const { data: branchData, isLoading } = useFetchBranch(Number(id));

    if (isLoading || !branchData) {
        return (
            <Spin
                className="m-auto mt-20 block"
                size="large"
            />
        );
    }

    const branch = branchData.data;

    return (
        <div className="w-full p-6">
            <div className="mb-8">
                <Title
                    level={2}
                    className="flex items-center gap-2"
                >
                    <BankOutlined style={{ color: "#1677ff" }} />
                    {branch.name.en}
                </Title>
                <Text type="secondary">{branch.name.ar}</Text>
                <div className="mt-4">
                    <Button
                        type="primary"
                        className="bg-[#13476D]"
                        icon={<ArrowLeftOutlined />}
                        onClick={() => navigate("/all-branches")}
                    >
                        Back to Branches
                    </Button>
                </div>
            </div>

            {/* General Information Card */}
            <Card
                title={
                    <div className="flex flex-col">
                        <span className="text-lg font-semibold">General Information</span>
                        <span className="text-sm text-gray-500">Branch contact details and basic info</span>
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
                    <Descriptions.Item label="Phone Number">{branch.phone}</Descriptions.Item>
                    <Descriptions.Item label="Email Address">{branch.email}</Descriptions.Item>

                    <Descriptions.Item
                        label="Address"
                        span={2}
                    >
                        <Paragraph>{branch.address || "Address not specified"}</Paragraph>
                    </Descriptions.Item>

                    <Descriptions.Item label="Country">{branch.country.name.en}</Descriptions.Item>
                    <Descriptions.Item label="City (English)">{branch.city.en}</Descriptions.Item>

                    <Descriptions.Item label="City (Arabic)">{branch.city.ar}</Descriptions.Item>
                    <Descriptions.Item label="Assigned Shift">
                        {branch.shift?.title.en ? (
                            <div className="flex items-center gap-2">
                                <span>{branch.shift.title.en}</span>
                                <Tag color="blue">Active</Tag>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <span>No shift assigned</span>
                                <Tag color="orange">Pending</Tag>
                            </div>
                        )}
                    </Descriptions.Item>
                </Descriptions>
            </Card>

            {/* Location Details Card */}
            <Card
                title={
                    <div className="flex flex-col">
                        <span className="text-lg font-semibold">Location Details</span>
                        <span className="text-sm text-gray-500">GPS coordinates and location info</span>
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
                    <Descriptions.Item label="Longitude">{branch.long}</Descriptions.Item>
                    <Descriptions.Item label="Latitude">{branch.lat}</Descriptions.Item>
                </Descriptions>
            </Card>

            {/* Leave Policy Card */}
            <Card
                title={
                    <div className="flex flex-col">
                        <span className="text-lg font-semibold">Leave Policy</span>
                        <span className="text-sm text-gray-500">Annual leave and working days information</span>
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
                    <Descriptions.Item label="Annual Leave Days">
                        <div className="flex items-center gap-2">
                            <CalendarOutlined style={{ color: "#1677ff" }} />
                            <span>{branch.annual_leave_days} days per year</span>
                        </div>
                    </Descriptions.Item>
                    <Descriptions.Item label="Normal Working Days">
                        <div className="flex items-center gap-2">
                            <TeamOutlined style={{ color: "#1677ff" }} />
                            <span>{branch.normal_days} days per week</span>
                        </div>
                    </Descriptions.Item>

                    <Descriptions.Item label="Sick Leave Days">
                        <div className="flex items-center gap-2">
                            <ClockCircleOutlined style={{ color: "#1677ff" }} />
                            <span>{branch.sick_days} days per year</span>
                        </div>
                    </Descriptions.Item>
                </Descriptions>
            </Card>
        </div>
    );
};

export default ShowBranch;
