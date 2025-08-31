"use client"

import { StreakCalendar } from '@/components/ui/streakCalendar'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { format, parseISO } from "date-fns";
import React from 'react'
import { Activity, BookOpen, CalendarDays, CirclePlay, Dot, Search, ShieldCheck, SkipForward } from 'lucide-react';
import { cn } from '@/components/ui/utils';
import clsx from 'clsx';
import { useRouter } from 'next/router';
import { Button } from '@/components/ui/Button';

// import { Tooltip } from 'react-tooltip';

// custom tooltip here ⬇️
const CustomTooltip = ({ active, payload, label, coordinate }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="!bg-[var(--card)] border text-[var(--foreground)] rounded p-2 shadow text-sm"
        style={{
          position: "absolute",
          left: coordinate?.x ? coordinate.x + 10 : 0,
          top: coordinate?.y ? coordinate.y - 40 : 0,
          background: "white",
          border: "1px solid #ccc",
          borderRadius: "6px",
          padding: "8px 12px",
          minWidth: "100px",   // prevents collapsing
          whiteSpace: "nowrap", // keeps text in one line
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          pointerEvents: "none",
        }}
      >
        <p className="font-medium">{label}</p>
        <p>{`Study Hours: ${payload[0].value}`}</p>
        <p className="text-[var(--text-light)]">🔥 Keep pushing!</p>
      </div>
    );
  }
  return null;
};

export default function InsightPage() {

  // Mock Data

  // Mock data for Bar chart
  const weeklyData = {
    "2025-08-25": 4,
    "2025-08-26": 6,
    "2025-08-27": 2,
    "2025-08-28": 5,
    "2025-08-29": 12,
    "2025-08-30": 3,
    "2025-08-31": 7,
  };

  // Mock data for Streak Calendar
  const streakData = [1, 2, 4, 5, 7, 8, 9, 10];

  // Mock Data for Course List
  const mockCourses = [
    {
      id: 1,
      title: "Introduction to React Development",
      progress: 65,
    },
    {
      id: 2,
      title: "Advanced JavaScript Concepts",
      progress: 75,
    },
    {
      id: 3,
      title: "Database Design Fundamentals",
      progress: 30,
    },
    {
      id: 4,
      title: "Web Accessibility Best Practices",
      progress: 55,
    },
    {
      id: 5,
      title: "Modern CSS Techniques",
      progress: 45,
    },
    {
      id: 6,
      title: "Python for Data Science",
      progress: 20,
    },
  ];

  return (
    <div className='my-4 container page-container flex flex-col justify-center gap-4'>

      {/* Heading (scrolls away) */}

      <div className='mb-4'>
        <h1 className="text-4xl mb-2">Learning Insight</h1>
        <p className="text-md !text-[var(--primary)]">Track your progress and discover your learning patterns</p>
      </div>

      {/* Bar Chart */}
      <div className='bg-[var(--card)] pr-2 py-4 border rounded-md'>

        {/* graph title */}
        <div className='mx-6 my-3 flex items-center gap-2'>
          <span className='text-[var(--primary)]'><Activity /></span>
          <h2>Weekly Activity</h2>
        </div>
        <BarGraph data={weeklyData} />
      </div>

      {/* Course list and Streak */}
      <div className='flex items-center gap-4'>

        {/* Course List */}
        <div className='flex flex-col gap-2 justify-center bg-[var(--card)] border rounded-md p-2 h-128 flex-1'>
          <div className='flex items-center gap-2 py-2 border-b-2'>
            <span className='text-[var(--primary)]'><BookOpen /></span>
            <h2>Course List</h2>
          </div>
          <div className='overflow-y-auto'>
            {mockCourses.map((course, index) => (
              <CourseCard id={course.id} title={course.title} progress={course.progress} key={index} />
            ))}
          </div>

        </div>
        {/* Monthly Streak */}
        <StreakCalendar streakDays={streakData} />

      </div>
    </div>
  )
}


// Bar Graph Component 
type WeeklyData = Record<string, number>; // { "2025-08-25": 4, ... }

interface BarGraphProps {
  data: WeeklyData;
  className?: string
}

const BarGraph: React.FC<BarGraphProps> = ({ data, className }) => {
  // 🔹 Convert object into array of { day, value }
  const formattedData = Object.entries(data).map(([date, hours]) => ({
    day: format(parseISO(date), "EEE"), // short day name like Mon, Tue
    value: hours,
  }));

  return (
    <div className={cn("w-full h-64", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={formattedData} margin={{ top: 2, right: 15, left: 3, bottom: 2 }}>
          <CartesianGrid stroke={`var(--text-light)`} strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis domain={[0, (dataMax: number) => Math.ceil(dataMax * 1.2)]} />
          <Tooltip content={<CustomTooltip />} offset={20} cursor={false} />
          <Bar dataKey="value" fill={`var(--primary)`} radius={[6, 6, 0, 0]} activeBar={{ fill: "#3c1960" }} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

type Course = {
  id: number,
  title: string,
  progress: number,
  className?: string
}

export const CourseCard = ({ id, title, progress, className }: Course) => {

  // const router = useRouter()
  return (
    // Is there need to pass a key? pr the id will be needed at the time of routing
    <div className={clsx("flex items-center border-b-2 gap-4 p-4 w-full", "hover: shadow-sm hover:brightness-110", className)}>
      <div className={clsx("flex flex-col justify-center gap-1 w-full")}>
        <div className={clsx("flex justify-between items-center")}>
          <div>
            <h3>{title}</h3>
          </div>
          {/* Continue Learning or view certificate */}
          <div>
            <Button>
              <Search size={18} />
              <span >
                View Insights
              </span>
            </Button>
          </div>
        </div>
        {/* Progress Bar */}
        <div className="w-full mt-2">
          <div className="flex justify-between item-center m-2  ">
            <p className="text-sm text-right mt-1 text-[var(--primary)]">Progress</p>
            <div className="text-sm text-right mt-1 text-[var(--primary)]">{progress}% completed</div>
          </div>
          <div className="w-full h-2 bg-gray-300 rounded-full">
            <div
              className="h-2 bg-[var(--primary)] rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

      </div>
    </div >
  )
}


