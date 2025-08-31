"use client";

import { Calendar, Flame } from "lucide-react";
import React, { useState, useMemo } from "react";
import { cn } from "./utils";

// Props for streaks
type StreakCalendarProps = {
  streakDays?: number[]; // list of dates that are streaks (e.g., [1,2,5,10])
  className?: string
};

export const StreakCalendar: React.FC<StreakCalendarProps> = ({ streakDays = [] , className}) => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth()); // 0-11
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  // --- Helper to get days grid
  const getDaysInMonthGrid = (month: number, year: number) => {
    const firstDay = new Date(year, month, 1).getDay(); // Sun=0
    const lastDate = new Date(year, month + 1, 0).getDate();

    const days: (number | null)[] = [];

    // Empty slots before 1st
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Actual days
    for (let d = 1; d <= lastDate; d++) {
      days.push(d);
    }

    // Fill till Saturday
    const lastDay = new Date(year, month, lastDate).getDay();
    for (let i = lastDay + 1; i <= 6; i++) {
      days.push(null);
    }

    return days;
  };

  const daysWithPadding = useMemo(() => getDaysInMonthGrid(currentMonth, currentYear), [currentMonth, currentYear]);

  // --- Month label
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (

    <div className={cn("w-[23em] border rounded-lg shadow bg-[var(--card)]", className)}>
      <div className="p-4">
        {/* Header */}
        <div className="font-bold text-xl mb-2 flex items-center gap-2">
          <span className="text-[var(--primary)]">
            <Calendar size={18}/>
          </span>
          Monthly Streak
        </div>
        <div className="flex items-center justify-center mb-4">
          <h2 className="text-lg">
            {monthNames[currentMonth]} {currentYear}
          </h2>
        </div>

        <div className="pl-3">
          <div className="grid grid-cols-7 gap-2 text-center mb-4">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
              <div key={d} className="w-8 flex items-center justify-center text-[var(--primary)] text-semibold">
                {d}
              </div>
            ))}
          </div>

          {/* Dates Grid */}
          <div className="grid grid-cols-7 gap-1 text-center items-center">
            {daysWithPadding.map((day, idx) => {
              const isStreak = day !== null && streakDays.includes(day);
              return (
                <div
                  key={idx}
                  className={`w-10 h-10 flex items-center justify-center rounded-full text-center ${day === null
                    ? "bg-transparent"
                    : isStreak
                      ? " text-white font-bold bg-[#c6521931] "
                      : "bg-[var(--background)] "
                    }`}
                >
                  {day ? (isStreak ?
                    <svg xmlns="http://www.w3.org/2000/svg"
                      width="24" height="24"
                      viewBox="0 0 24 24"
                      fill="url(#fireGradient)"
                      stroke="url(#fireGradient)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-flame">
                      <defs>
                        <linearGradient id="fireGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#ffcc00" />
                          <stop offset="40%" stopColor="#ff6600" />
                          <stop offset="70%" stopColor="#ff0000" />
                        </linearGradient>
                      </defs>
                      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 
           .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 
           1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
                    </svg>

                    : day) : ""}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      <div className="flex items-center justify-center mb-4 !p-0">
        {/* current streak */}
        <div className="flex flex-col items-center justify-center gap-2 py-2 px-4 border-r w-full">
          <h2 className="text-lg">Current Streak</h2>
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg"
              width="24" height="28"
              viewBox="0 0 24 24"
              fill="url(#fireGradient)"
              stroke="url(#fireGradient)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-flame">
              <defs>
                <linearGradient id="fireGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ffcc00" />
                  <stop offset="40%" stopColor="#ff6600" />
                  <stop offset="70%" stopColor="#ff0000" />
                </linearGradient>
              </defs>
              <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 
           .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 
           1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
            </svg>
            <span className="font-lg">11</span>
          </div>
        </div>
        {/* Max streak */}
        <div className="flex flex-col items-center justify-center gap-2 py-2 px-4 w-full">
          <h2 className="text-lg">Max Streak</h2>
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg"
              width="40" height="28"
              viewBox="0 0 120 30">

              <defs>
                <linearGradient id="fireGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ffcc00" />
                  <stop offset="40%" stopColor="#ff6600" />
                  <stop offset="70%" stopColor="#ff0000" />
                  <stop offset="100%" stopColor="#8000ff" />
                </linearGradient>
              </defs>

              <text x="50%" y="50%"
                dominantBaseline="middle"
                textAnchor="middle"
                fontSize="64"
                fontFamily="monospace"
                fill="url(#fireGradient)">
                &lt;/&gt;
              </text>
            </svg>

            <span className="font-lg">11</span>
          </div>
        </div>
      </div>
    </div>

  );
};
