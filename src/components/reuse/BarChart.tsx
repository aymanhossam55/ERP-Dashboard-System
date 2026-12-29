// components/reuse/BarChart.tsx
import { ResponsiveBar } from "@nivo/bar";

interface BarChartProps {
    completed: number;
    uncompleted: number;
}

const BarChart = ({ completed, uncompleted }: BarChartProps) => {
    const currentMonth = new Date().toLocaleString("default", { month: "short" });

    const data = [
        {
            Month: currentMonth,
            Completed: completed,
            "Not Completed": uncompleted,
        },
    ];

    const showEmptyMessage = completed === 0 && uncompleted === 0;

    return (
        <div>
            {showEmptyMessage && (
                <div className="mb-2 text-center text-sm text-gray-500">
                    <span>No completed / Not Completed projects founded yet in this month</span>
                </div>
            )}
            <div style={{ height: 400 }}>
                <ResponsiveBar
                    data={data}
                    keys={["Completed", "Not Completed"]}
                    indexBy="Month"
                    groupMode="grouped"
                    margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
                    padding={0.4}
                    valueScale={{ type: "linear" }}
                    indexScale={{ type: "band", round: true }}
                    colors={({ id }) => (id === "Completed" ? "#1FC16B" : "#FF5A5F")}
                    borderRadius={6}
                    borderWidth={4}
                    borderColor="#F1F5F9"
                    axisTop={null}
                    axisRight={null}
                    axisBottom={{
                        tickSize: 5,
                        tickPadding: 5,
                        tickRotation: 0,
                        legend: "Month",
                        legendPosition: "middle",
                        legendOffset: 32,
                    }}
                    axisLeft={{
                        tickSize: 5,
                        tickPadding: 5,
                        tickRotation: 0,
                        legend: "Count",
                        legendPosition: "middle",
                        legendOffset: -40,
                    }}
                    labelSkipWidth={12}
                    labelSkipHeight={12}
                    legends={[
                        {
                            dataFrom: "keys",
                            anchor: "bottom-right",
                            direction: "column",
                            translateX: 120,
                            itemsSpacing: 4,
                            itemWidth: 100,
                            itemHeight: 20,
                            itemDirection: "left-to-right",
                            itemOpacity: 1,
                            symbolSize: 20,
                            symbolShape: ({ x, y, size, fill, borderWidth, borderColor }) => (
                                <rect
                                    x={x}
                                    y={y}
                                    width={size}
                                    height={size}
                                    rx={10}
                                    ry={10}
                                    fill={fill}
                                    strokeWidth={borderWidth}
                                    stroke={borderColor}
                                />
                            ),
                        },
                    ]}
                    animate={true}
                    motionConfig="wobbly"
                />
            </div>
        </div>
    );
};

export default BarChart;
