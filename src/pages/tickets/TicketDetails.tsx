import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { Card, Form, Input, Typography, Image, List, Button } from "antd";
import useViewTicket from "../../hooks/tickets/ViewTickets";
import TextArea from "antd/es/input/TextArea";
import useCreateTicketMessage from "../../hooks/tickets/useCreateTicketMessage";
import { SendHorizontal } from "lucide-react";

const { Title } = Typography;

const TicketDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const ticketId = Number(id);
    const [messageContent, setMessageContent] = useState("");

    const { data: ticket, isLoading, isError } = useViewTicket(ticketId, !!ticketId);
    const { mutate: CrateTicketMutate } = useCreateTicketMessage();

    // 👇 Ref for the List container to control scroll
    const listRef = useRef<HTMLDivElement>(null);

    const handleSendMessage = () => {
        CrateTicketMutate(
            { ticketId, content: messageContent },
            {
                onSettled: () => {
                    setMessageContent("");
                },
            },
        );
    };

    // 👇 Scroll to bottom when ticket.messages change
    useEffect(() => {
        if (listRef.current) {
            listRef.current.scrollTop = listRef.current.scrollHeight;
        }
    }, [ticket?.messages]);

    if (isLoading) return <p>Loading...</p>;
    if (isError || !ticket) return <p>Error loading ticket.</p>;

    return (
        <Card
            title="Ticket Details"
            style={{ margin: "0 auto", marginTop: 40 }}
        >
            <Form layout="vertical">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Form.Item
                        label="Title"
                        className="font-bold"
                    >
                        <Input
                            className="font-normal"
                            value={ticket.title}
                            disabled
                        />
                    </Form.Item>

                    <Form.Item
                        label="Client"
                        className="font-bold"
                    >
                        <Input
                            className="font-normal"
                            value={ticket.client}
                            disabled
                        />
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        className="font-bold"
                    >
                        <Input
                            className="font-normal"
                            value={ticket.email}
                            disabled
                        />
                    </Form.Item>

                    <Form.Item
                        label="Status"
                        className="font-bold"
                    >
                        <Input
                            className="font-normal"
                            value={ticket.status}
                            disabled
                        />
                    </Form.Item>

                    {ticket.image && (
                        <Form.Item label="Image">
                            <Image
                                width={200}
                                src={ticket.image}
                                alt="Ticket"
                            />
                        </Form.Item>
                    )}
                </div>
            </Form>

            <Title
                level={4}
                style={{ marginTop: 30 }}
            >
                Messages
            </Title>

            {/* 👇 Attach ref and preserve your className and styles */}
            <div
                ref={listRef}
                className="max-h-[600px] overflow-y-auto"
            >
                <List
                    bordered
                    dataSource={ticket.messages}
                    renderItem={(msg) => (
                        <List.Item
                            style={{
                                display: "flex",
                                justifyContent: msg.is_admin ? "flex-end" : "flex-start",
                                background: "transparent",
                            }}
                        >
                            <div
                                style={{
                                    maxWidth: "70%",
                                    backgroundColor: msg.is_admin ? "#e6f7ff" : "#f5f5f5",
                                    color: "#000",
                                    padding: "8px 12px",
                                    borderRadius: 8,
                                    textAlign: "left",
                                }}
                            >
                                <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 12, color: "#888" }}>
                                    {msg.is_admin ? "Admin" : "Client"}
                                </div>
                                <div>{msg.message}</div>
                            </div>
                        </List.Item>
                    )}
                />
            </div>

            <TextArea
                className="mt-5"
                showCount
                placeholder="Add Message"
                style={{ height: 120, resize: "none" }}
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
            />

            <Button
                className="mt-3 flex items-center bg-[#13476D]"
                type="primary"
                onClick={handleSendMessage}
            >
                <span>Send Message</span>
            </Button>
        </Card>
    );
};

export default TicketDetails;
