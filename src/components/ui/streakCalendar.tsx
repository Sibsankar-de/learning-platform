"use client";

import React, { useState, useMemo } from "react";

// Props for streaks
type StreakCalendarProps = {
  streakDays?: number[]; // list of dates that are streaks (e.g., [1,2,5,10])
};

export const StreakCalendar: React.FC<StreakCalendarProps> = ({ streakDays = [] }) => {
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
    <div className="w-full max-w-md mx-auto p-4 border rounded-lg shadow bg-[var(--card)] ">
      {/* Header */}
      <div className="flex items-center justify-center mb-4">
        <h2 className="text-lg font-bold ">
          {monthNames[currentMonth]} {currentYear}
        </h2>
      </div>

      {/* Days of week */}
      {/* <div className="grid grid-cols-7 font-medium mb-2 text-sm text-center text-[var(--primary)] ">
        <div>Sun</div>
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
      </div> */}

      <div className="pl-3">
        <div className="grid grid-cols-7 gap-2 text-center">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
            <div key={d} className="w-8 flex items-center justify-center text-[var(--primary)] text-semibold">
              {d}
            </div>
          ))}
        </div>

        {/* Dates Grid */}
        <div className="grid grid-cols-7 gap-2 text-center items-center">
          {daysWithPadding.map((day, idx) => {
            const isStreak = day !== null && streakDays.includes(day);
            return (
              <div
                key={idx}
                className={`w-8 h-8 flex items-center justify-center rounded ${day === null
                  ? "bg-transparent"
                  : isStreak
                    ? "bg-green-500 text-white font-bold"
                    : "bg-[var(--background)] "
                  }`}
              >
                {day ? (isStreak ? "🔥" : day) : ""}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
