import React, { useEffect } from "react";
import { Form, Input, Button, Select } from "antd";
import { useParams, useNavigate } from "react-router-dom";
import useFetchPositions from "../../hooks/positions/AllPositions";
import Loader from "../../components/reuse/Loader";
import useGetPositionById from "../../hooks/positions/getPosition";
import useUpdatePosition from "../../hooks/positions/updatePosition";

const { Option } = Select;

const UpdatePosition: React.FC = () => {
    const [form] = Form.useForm();
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const { data: position, isLoading: loadingPosition, isError: loadError } = useGetPositionById(id);
    const { mutate: updatePosition, isPending: loadingUpdate, isError, error } = useUpdatePosition(id);
    const { data: positionsData, isLoading: loadingPositions } = useFetchPositions();

    useEffect(() => {
        if (position) {
            form.setFieldsValue({
                name_en: position.name.en,
                name_ar: position.name.ar,
                parent_id: position.parent_id,
            });
        }
    }, [position, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();

            const formattedData = {
                name: {
                    en: values.name_en,
                    ar: values.name_ar,
                },
                parent_id: values.parent_id,
            };

            updatePosition(formattedData, {
                onSuccess: () => navigate("/all-positions"),
            });
        } catch (err) {
            console.error("Validation failed:", err);
        }
    };

    if (loadError) {
        return <div className="p-6 text-red-600">Failed to load position data.</div>;
    }

    return (
        <div className="relative rounded-md bg-white p-6 shadow">
            <h2 className="mb-4 text-xl font-semibold">Update Position</h2>

            {(loadingPosition || loadingUpdate) && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100/80 bg-opacity-50">
                    <Loader />
                </div>
            )}

            <Form
                form={form}
                layout="vertical"
                className="rounded-md border bg-gray-50 p-6"
            >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Form.Item
                        label={<span className="font-semibold">Name (EN)*</span>}
                        name="name_en"
                        rules={[{ required: true, message: "Please enter name in English" }]}
                    >
                        <Input placeholder="Enter name in English" />
                    </Form.Item>

                    <Form.Item
                        label={<span className="font-semibold">Name (AR)*</span>}
                        name="name_ar"
                        rules={[{ required: true, message: "Please enter name in Arabic" }]}
                    >
                        <Input placeholder="Enter name in Arabic" />
                    </Form.Item>

                    <Form.Item
                        label={<span className="font-semibold">Parent Position*</span>}
                        name="parent_id"
                        className="md:col-span-2"
                    >
                        <Select
                            showSearch
                            placeholder="Select parent position"
                            loading={loadingPositions}
                            optionFilterProp="children"
                        >
                            {positionsData?.map((pos) => (
                                <Option
                                    key={pos.id}
                                    value={pos.id}
                                >
                                    {pos.name.en} / {pos.name.ar}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </div>

                {isError && (
                    <div className="w-full rounded-lg bg-red-200 p-3 text-center text-red-900">
                        {error.response?.data.message || "Something went wrong"}
                    </div>
                )}

                <div className="mt-6 flex justify-end">
                    <Button
                        type="primary"
                        className="bg-[#13476D]"
                        onClick={handleSubmit}
                    >
                        Update Position
                    </Button>
                </div>
            </Form>
        </div>
    );
};

export default UpdatePosition;
