"use client"

import React from 'react'
import { PrimaryCard } from '@/components/ui/card';
import { ChartPie, ChartSpline, Lightbulb, MessageCircleMore, Target, TrendingUp } from 'lucide-react';
import { CartesianGrid, Label, Line, LineChart, Pie, PieChart, ResponsiveContainer, Sector, SectorProps, Tooltip, XAxis, YAxis } from 'recharts';



// Mock Datas

// Data for attention score
const attentionScoreData = [
    { lecture: "Lecture 1", attention: 78 },
    { lecture: "Lecture 2", attention: 85 },
    { lecture: "Lecture 3", attention: 65 },
    { lecture: "Lecture 4", attention: 42 },
    { lecture: "Lecture 5", attention: 74 },
];

// Data for doubts
const doubtsData = [
    { name: "Beginner", value: 120, fill: "#34d399" }, // green
    { name: "Intermediate", value: 90, fill: "#fbbf24" }, // yellow
    { name: "Advanced", value: 60, fill: "#60a5fa" }, // blue
    { name: "Irrelevant", value: 30, fill: "#f87171" }, // red
];

// Data for Recommendations
const recommendations = [
    {
        category: "tips",
        title: "Optimize Study Time",
        priority: "high",
        message: "Your peak performance is on weekends. Plan your toughest tasks then.",
    },
    {
        category: "progress",
        title: "Focus Areas",
        priority: "medium",
        message: "You have 10 lectures in progress. Completing them will boost progress by 25%.",
    },
    {
        category: "tips",
        title: "Study Tip",
        priority: "low",
        message: "Your average session length is 52 minutes. Take breaks every 45 minutes.",
    },
    {
        category: "growth",
        title: "Consistency",
        priority: "high",
        message: "You studied 4 out of 7 days this week. Aim for at least 6 days.",
    }
];


export default function CourseInsight() {

    return (
        <div>

            {/* Attention - Lecture line chart */}
            <PrimaryCard className='mt-12 !max-md:p-4'>
                <div className='mb-4'>
                    <div className='flex gap-4 items-center mb-2'>
                        <span className='text-[var(--primary)]'><ChartSpline /></span>
                        <h2 className="text-2xl mb-2">Learning Progress</h2>
                    </div>
                    <p className="text-md !text-[var(--primary)]">Track your understanding over lectures</p>
                </div>
                <AttentionLineChart data={attentionScoreData} />
            </PrimaryCard>

            <div className='grid grid-cols-2 max-md:grid-cols-1 gap-6 mt-6'>
                {/* Pie chart - doubts Analysis */}
                <PrimaryCard className='!bg-transparent !p-0'>
                    <div className='mb-4'>
                        <div className='flex gap-4 items-center mb-2'>
                            <span className='text-[var(--primary)]'><ChartPie /></span>
                            <h2 className="text-2xl mb-2">Doubts Distribution</h2>
                        </div>
                        <p className="text-md !text-[var(--primary)] ">Breakdown by difficulty</p>
                    </div>
                    <div className='bg-[var(--card)] border rounded-lg pr-2'>
                        <DoubtsPieChart data={doubtsData} />
                    </div>
                </PrimaryCard>

                {/* Personalized Recommendations */}
                <PrimaryCard className='!bg-transparent !p-0'>
                    <div className='mb-4'>
                        <div className='flex gap-4 items-center mb-2'>
                            <span className='text-[var(--primary)]'><MessageCircleMore /></span>
                            <h2 className="text-2xl mb-2">Personalised Recommendations</h2>
                        </div>
                        <p className="text-md !text-[var(--primary)]">AI-powered insights to improve your learning</p>
                    </div>

                    {/* Recommendation list  */}
                    <div>
                        {recommendations.map((item, index) => (
                            <RecommendationTab key={index} data={item} />
                        ))}
                    </div>
                </PrimaryCard>
            </div>
        </div>
    )
}







// Line Chart Component

//Custom ToolTip

const CustomAttentionChartTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || !payload.length) return null;

    const score = payload[0].value;

    // Decide message + color based on score
    let message = "";
    let bgColor = "";
    if (score < 50) {
        message = "Low attention — needs improvement!";
        bgColor = "bg-red-100 text-red-700 border-red-300";
    } else if (score < 80) {
        message = "Decent focus — You can do better.";
        bgColor = "bg-yellow-100 text-yellow-700 border-yellow-300";
    } else {
        message = "Excellent attention — keep it up!";
        bgColor = "bg-green-100 text-green-700 border-green-300";
    }

    return (
        <div
            className={`rounded-xl border px-4 py-3 max-sm:px-2 max-sm:py-1 shadow-lg !max-sm:text-xs ${bgColor}`}
        >
            <p className="text-sm font-semibold">{label}</p>
            <p className="text-sm">Attention Score: <span className="font-bold">{score}</span></p>
            <p className="mt-1 text-sm italic">{message}</p>
        </div>
    );
};


export const AttentionLineChart = ({ data }: { data: Record<string, any>[] }) => {
    return (
        <div className="w-full h-80">
            <ResponsiveContainer>
                <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                    <CartesianGrid stroke={`var(--text-light)`} strokeDasharray="3 3" />
                    <XAxis dataKey="lecture" tickMargin={5} tick={false} />
                    <Label
                        value="Lectures"
                        position="bottom"
                        offset={30}
                        style={{
                            textAnchor: "middle",
                            fill: "var(--primary)",
                            fontSize: 14
                        }} />
                    <YAxis />
                    <Label
                        value="Attention Score"
                        position="insideLeft"
                        angle={-90}
                        offset={-40}
                        style={{
                            textAnchor: "middle",
                            fill: "var(--primary)",
                            fontSize: 14
                        }} />
                    <Tooltip content={<CustomAttentionChartTooltip />} offset={20} cursor={false} />
                    <Line
                        type="monotone"
                        dataKey="attention"
                        stroke={`#3B82F6`}
                        strokeWidth={2}
                        dot={{ r: 5 }}
                        activeDot={{ r: 7 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

// Pie chart Component




type Coordinate = {
    x: number;
    y: number;
};

type PieSectorData = {
    percent?: number;
    name?: string | number;
    midAngle?: number;
    middleRadius?: number;
    tooltipPosition?: Coordinate;
    value?: number;
    paddingAngle?: number;
    dataKey?: string;
    payload?: any;
};

type PieSectorDataItem = React.SVGProps<SVGPathElement> &
    Partial<SectorProps> &
    PieSectorData;



// ✅ Custom active shape renderer
const renderActiveShape = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
    payload,
    percent,
    value,
}: PieSectorDataItem) => {
    const RADIAN = Math.PI / 180;
    const sin = Math.sin(-RADIAN * (midAngle ?? 1));
    const cos = Math.cos(-RADIAN * (midAngle ?? 1));
    const sx = (cx ?? 0) + ((outerRadius ?? 0) + 10) * cos;
    const sy = (cy ?? 0) + ((outerRadius ?? 0) + 10) * sin;
    const mx = (cx ?? 0) + ((outerRadius ?? 0) + 30) * cos;
    const my = (cy ?? 0) + ((outerRadius ?? 0) + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? "start" : "end";

    return (
        <g>
            {/* Category name in the center */}
            {/* <text x={cx} y={cy} dy={8} textAnchor="middle" className="fill-white font-light">
                {payload.name}
            </text> */}

            {/* Main slice */}
            <Sector
                cx={cx}
                cy={cy}
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                startAngle={startAngle}
                endAngle={endAngle}
                fill={fill}
            />
            {/* Highlight ring */}
            <Sector
                cx={cx}
                cy={cy}
                startAngle={startAngle}
                endAngle={endAngle}
                innerRadius={(outerRadius ?? 0) + 6}
                outerRadius={(outerRadius ?? 0) + 10}
                fill={fill}
            />

            {/* Connector line */}
            <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" />
            <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />

            {/* Labels */}
            <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} textAnchor={textAnchor} className="fill-[var(--foreground)] text-md">
                <tspan x={ex + (cos >= 0 ? 1 : -1) * 12} dy={0}>
                    {payload.name}
                </tspan>
                {/* <tspan x={ex + (cos >= 0 ? 1 : -1) * 12} dy={18}>
                    {`  ${value}   doubts`}
                </tspan> */}
            </text>
            <text
                x={ex + (cos >= 0 ? 1 : -1) * 12}
                y={ey}
                dy={18}
                textAnchor={textAnchor}
                className="fill-[var(--text-light)] text-sm"
            >
                {`(${((percent ?? 1) * 100).toFixed(1)}%)`}
            </text>
        </g>
    );
};

//Pie chart component

export const DoubtsPieChart = ({ data }: { data: Record<string, any>[] }) => {

    return (
        <div className="w-auto h-120 flex flex-col items-center justify-center gap-4">
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                        activeShape={renderActiveShape}
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={110}
                        dataKey="value"
                    />
                    <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-[var(--primary)] text-lg font-semibold"
                    >
                        Doubt Type
                    </text>
                </PieChart>
            </ResponsiveContainer>

            {/* Legend */}
            <div className="flex flex-wrap h-auto mb-4 items-center gap-6 text-lg max-sm:text-sm text-[var(--text-light)] m-2">
                {data.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                        <span
                            className="w-5 h-5 rounded-[3px]"
                            style={{ backgroundColor: item.fill }}
                        ></span>
                        <span>{item.name}</span>
                    </div>
                ))}
            </div>
        </div>

    );
};

// Recommendation tab

export const RecommendationTab = ({ data }: { data: Record<string, any> }) => {
    const icon: Record<string, any> = {
        progress: <Target size={30} />,
        growth: <TrendingUp size={30} />,
        tips: <Lightbulb size={30} />
    };

    // Recommendation priority color
    const bgColor: Record<string, any> = {
        low: ["#96C0FFAD", "#3B82F6"],
        medium: ["#FEC180EC", "#F59E0B"],
        high: ["#FE8080D1", "#EF4444"]
    }

    return (
        <div className='flex items-center gap-2 p-4 mb-2 bg-[var(--card)] border rounded-lg hover:brightness-105 transition-all duration-200'>
            <span className='text-[var(--primary)] mr-2'>
                {icon[data.category]}
            </span>
            <div className='flex flex-col justify-center gap-2'>
                <div className='flex gap-2 items-center'>
                    <h3 className='text-lg font-semibold'>{data.title}</h3>
                    <p className='text' style={{ backgroundColor: bgColor[data.priority][0], color: bgColor[data.priority][1] }}>{data.level}</p>
                </div>
                <p className='text-[var(--primary)]'>{data.message}</p>
            </div>
        </div>
    )

} 