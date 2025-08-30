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

  // --- Month Navigation
  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((prev) => prev - 1);
    } else {
      setCurrentMonth((prev) => prev - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((prev) => prev + 1);
    } else {
      setCurrentMonth((prev) => prev + 1);
    }
  };

  // --- Month label
  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  return (
    <div className="w-full max-w-md mx-auto p-4 border rounded-lg shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={goToPreviousMonth}
          className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
        >
          ←
        </button>
        <h2 className="text-lg font-semibold">
          {monthNames[currentMonth]} {currentYear}
        </h2>
        <button
          onClick={goToNextMonth}
          className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
        >
          →
        </button>
      </div>

      {/* Days of week */}
      <div className="grid grid-cols-7 text-center font-medium mb-2 text-sm">
        <div>Sun</div>
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
      </div>

      {/* Dates Grid */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {daysWithPadding.map((day, idx) => {
          const isStreak = day !== null && streakDays.includes(day);
          return (
            <div
              key={idx}
              className={`w-10 h-10 flex items-center justify-center rounded ${
                day === null
                  ? "bg-transparent"
                  : isStreak
                  ? "bg-green-500 text-white font-bold"
                  : "bg-gray-100"
              }`}
            >
              {day ? (isStreak ? "🔥" : day) : ""}
            </div>
          );
        })}
      </div>
    </div>
  );
};
