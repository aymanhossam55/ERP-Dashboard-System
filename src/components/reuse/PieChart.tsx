import { ResponsivePie } from "@nivo/pie";

export interface PieChartDatum {
    id: string | number;
    label?: string;
    value: number;
    color?: string;
}

interface PieChartProps {
    data: PieChartDatum[];
    percentage: number; // Added for dynamic percentage if needed
    middleWord: string;
}

const PieChart = ({ data, percentage, middleWord }: PieChartProps) => {
    return (
        <div style={{ height: "500px" }}>
            <ResponsivePie
                data={data}
                margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
                innerRadius={0.55} // smaller pie, larger center space
                padAngle={0.6}
                cornerRadius={2}
                activeOuterRadiusOffset={8}
                colors={{ datum: "data.color" }}
                arcLinkLabelsSkipAngle={10}
                arcLinkLabelsTextColor="#333333"
                arcLinkLabelsThickness={2}
                arcLinkLabelsColor={{ from: "color" }}
                arcLabelsSkipAngle={10}
                arcLabelsTextColor={{ from: "color", modifiers: [["darker", 2]] }}
                legends={[
                    {
                        anchor: "bottom",
                        direction: "row",
                        translateY: 56,
                        itemWidth: 100,
                        itemHeight: 18,
                        symbolShape: "circle",
                    },
                ]}
                layers={[
                    "arcs",
                    "arcLabels",
                    "arcLinkLabels",
                    "legends",
                    // Custom layer to add white circular background + text
                    (props) => {
                        const radius = 80; // radius of the white circle background
                        return (
                            <g transform={`translate(${props.centerX}, ${props.centerY})`}>
                                {/* White circular background */}
                                <circle
                                    r={radius}
                                    fill="white"
                                />

                                {/* Percentage text */}
                                <text
                                    y={-10}
                                    textAnchor="middle"
                                    dominantBaseline="central"
                                    style={{
                                        fontSize: 24,
                                        fontWeight: "bold",
                                        fill: "#333333",
                                    }}
                                >
                                    {percentage}%
                                </text>

                                {/* "Completed" text */}
                                <text
                                    y={20}
                                    textAnchor="middle"
                                    dominantBaseline="central"
                                    style={{
                                        fontSize: 16,
                                        fill: "#333333",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {middleWord}
                                </text>
                            </g>
                        );
                    },
                ]}
            />
        </div>
    );
};

export default PieChart;
