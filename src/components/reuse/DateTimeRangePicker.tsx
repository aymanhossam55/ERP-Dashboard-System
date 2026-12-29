import { DatePicker, TimePicker, Form, Space } from "antd";
import dayjs from "dayjs";
import { useState } from "react";

const DateTimeRangePicker = () => {
    const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs | null>(null);
    const [timeFrom, setTimeFrom] = useState<dayjs.Dayjs | null>(null);
    const [timeTo, setTimeTo] = useState<dayjs.Dayjs | null>(null);

    const handleDateChange = (date: dayjs.Dayjs | null) => {
        setSelectedDate(date);
    };

    const handleTimeFromChange = (time: dayjs.Dayjs | null) => {
        setTimeFrom(time);
    };

    const handleTimeToChange = (time: dayjs.Dayjs | null) => {
        setTimeTo(time);
    };

    return (
        <Form layout="vertical">
            <Form.Item
                label="Select Date"
                required
            >
                <DatePicker
                    value={selectedDate}
                    onChange={handleDateChange}
                    style={{ width: "100%" }}
                />
            </Form.Item>

            <Form.Item
                label="Select Time Range"
                required
            >
                <Space>
                    <TimePicker
                        value={timeFrom}
                        onChange={handleTimeFromChange}
                        format="HH:mm"
                        placeholder="From"
                    />
                    <TimePicker
                        value={timeTo}
                        onChange={handleTimeToChange}
                        format="HH:mm"
                        placeholder="To"
                    />
                </Space>
            </Form.Item>

            <pre>
                {selectedDate && timeFrom && timeTo
                    ? `Selected:\nDate: ${selectedDate.format("YYYY-MM-DD")}\nFrom: ${timeFrom.format("HH:mm")}\nTo: ${timeTo.format("HH:mm")}`
                    : "No selection yet"}
            </pre>
        </Form>
    );
};

export default DateTimeRangePicker;
