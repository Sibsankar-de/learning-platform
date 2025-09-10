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
import { Activity, BookOpen, Calendar, CalendarDays, ChartColumn, CirclePlay, Dot, Search, ShieldCheck, SkipForward } from 'lucide-react';
import { cn } from '@/components/ui/utils';
import clsx from 'clsx';
import { useRouter } from 'next/navigation';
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
      startDate: "April 10, 2024",
      progress: 65,
    },
    {
      id: 2,
      title: "Advanced JavaScript Concepts",
      startDate: "April 10, 2024",
      progress: 75,
    },
    {
      id: 3,
      title: "Database Design Fundamentals",
      startDate: "April 10, 2024",
      progress: 30,
    },
    {
      id: 4,
      title: "Web Accessibility Best Practices",
      startDate: "April 10, 2024",
      progress: 55,
    },
    {
      id: 5,
      title: "Modern CSS Techniques",
      startDate: "April 10, 2024",
      progress: 45,
    },
    {
      id: 6,
      title: "Python for Data Science",
      startDate: "April 10, 2024",
      progress: 20,
    },
  ];

  return (
    <div className='my-4 container page-container flex flex-col gap-4'>

      {/* Heading (scrolls away) */}

      <div className='mb-4'>
        <h1 className="text-4xl mb-2">Learning Insight</h1>
        <p className="text-md !text-[var(--primary)]">Track your progress and discover your learning patterns</p>
      </div>

      {/* Bar Chart */}
      <div className='bg-[var(--card)] pr-2 py-4 border rounded-md'>

        {/* graph title */}
        <div className='mx-6 my-3 flex items-center gap-4'>
          <span className='text-[var(--primary)]'><Activity /></span>
          <h2>Weekly Activity</h2>
        </div>
        <BarGraph data={weeklyData} />
      </div>

      {/* Course list and Streak */}
      <div className='flex flex-col justify-between items-center md:flex-row md:items-start gap-4'>

        {/* Course List */}
        <div className='flex flex-col gap-2 justify-center flex-1 w-full'>
          <div className='flex items-center gap-4 py-2'>
            <span className='text-[var(--primary)]'><BookOpen /></span>
            <h2>Course Insights</h2>
          </div>
          <div className='flex flex-col gap-2'>
            {mockCourses.map((course, index) => (
              <CourseCard id={course.id} title={course.title} progress={course.progress} startDate={course.startDate} key={index} />
            ))}
          </div>

        </div>
        {/* Monthly Streak */}
        <div className='flex flex-col gap-2 justify-center'>
          <div className="font-bold text-xl flex items-center gap-4 py-2">
            <span className="text-[var(--primary)]">
              <Calendar />
            </span>
            Monthly Streak
          </div>
          <StreakCalendar streakDays={streakData} className='sticky top-[70px]' />
        </div>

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
  className?: string,
  startDate: string
}

export const CourseCard = ({ id, title, progress, startDate, className }: Course) => {

  const router = useRouter();

  return (
    <div className={clsx("flex items-center gap-4 p-4 w-full bg-[var(--card)] rounded-md ", "hover: shadow-sm hover:brightness-110", className)}>
      <div className={clsx("flex flex-col md:justify-center gap-1 w-full")}>
        <div className={clsx("flex justify-between items-center gap-1 w-full")}>
          <div>
            <h3 className='sm:text-md'>{title}</h3>
            <div className='flex items-center text-[var(--primary)] '>
              <div className="text-sm  flex gap-2 items-center">
                <CalendarDays size={"1em"} />
                <span>{startDate}</span>
              </div>
              <Dot />
              <div className='flex items-center gap-2 text-sm '>
                {/* next topicName */}
                <span>{progress} %</span>
              </div>
            </div>
          </div>
          {/* Continue Learning or view certificate */}
          <div>
            <Button
            onClick={() => router.push(`/lecture`)}>
              <ChartColumn size={18} />
              <span className='text-sm whitespace-nowrap'>
                View Insights
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div >
  )
}


