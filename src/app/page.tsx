"use client"

import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FaPlus } from "react-icons/fa";
import { CourseCard } from "@/components/ui/CourseCard";

// Mock course data
const mockCourses = [
  {
    id: 1,
    title: "Introduction to React Development",
    startDate: "March 15, 2024",
    progress: 65,
    isCompleted: false,
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop&crop=center",
  },
  {
    id: 2,
    title: "Advanced JavaScript Concepts",
    startDate: "February 28, 2024",
    progress: 100,
    isCompleted: true,
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop&crop=center",
  },
  {
    id: 3,
    title: "Database Design Fundamentals",
    startDate: "April 2, 2024",
    progress: 30,
    isCompleted: false,
    thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=250&fit=crop&crop=center",
  },
  {
    id: 4,
    title: "Web Accessibility Best Practices",
    startDate: "January 10, 2024",
    progress: 100,
    isCompleted: true,
    thumbnail: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=250&fit=crop&crop=center",
  },
  {
    id: 5,
    title: "Modern CSS Techniques",
    startDate: "April 10, 2024",
    progress: 45,
    isCompleted: false,
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop&crop=center",
  },
  {
    id: 6,
    title: "Python for Data Science",
    startDate: "December 5, 2023",
    progress: 100,
    isCompleted: true,
    thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop&crop=center",
  },
];


export default function Home() {
  const [activeTab, setActiveTab] = useState<"ongoing" | "completed">("ongoing");

  const filteredCourses = mockCourses.filter((course) =>
    activeTab === "ongoing" ? !course.isCompleted : course.isCompleted
  );

  const ongoingCount = mockCourses.filter((c) => !c.isCompleted).length;
  const completedCount = mockCourses.filter((c) => c.isCompleted).length;


  return (
    <div className="min-h-screen container mx-auto flex flex-col gap-6 ">
      
        {/* Header */}
        <div className="flex justify-between items-center my-10">
          <div>
            <h1 className="text-3xl text-[var(--foreground)] mb-2">My Courses</h1>
            <p className="text-[var(--accent)]">
              Continue your learning journey or explore completed courses
            </p>
          </div >
          <Button className="bg-primary hover:bg-[var(--primary)]/90 text-[var(--foreground)] px-4 py-2">
            <FaPlus className="mr-2 my-1" />
            Add New Course
          </Button>
        </div>
      
      <div>
        {/* Toggle Pills */}
        <div className="flex  mb-6">
          <div className="flex bg-gray-800 rounded-full p-1 w-fit">
            <button
              onClick={() => setActiveTab("ongoing")}
              className={clsx(
                "px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300",
                activeTab === "ongoing"
                  ? "bg-white text-black shadow-sm"
                  : "text-purple-300 hover:text-white"
              )}
            >
              Ongoing ({ongoingCount})
            </button>
            <button
              onClick={() => setActiveTab("completed")}
              className={clsx(
                "px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300",
                activeTab === "completed"
                  ? "bg-white text-black shadow-sm"
                  : "text-purple-300 hover:text-white"
              )}
            >
              Completed ({completedCount})
            </button>
          </div>
        </div>

        {/* Course Cards */}
        <div className="flex flex-col w-100%  gap-4">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </div>
    </div>
  );
}