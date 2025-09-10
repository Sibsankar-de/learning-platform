"use client"

import clsx from "clsx";
import Image from "next/image";
import { useContext, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FaPlus } from "react-icons/fa";
import { CourseCard } from "@/components/CourseCard";
import { CirclePlay, Clock, Dot, Plus, StepForward } from "lucide-react";
import Toggle from "@/components/ui/toggle";
import AuthContext from "@/contexts/authcontext";
import { useEffect } from "react";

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

const courseNavOpts = [
  {
    key: "ongoing",
    value: "Ongoing",
    count: mockCourses.filter(course => !course.isCompleted).length,
  },
  {
    key: "completed",
    value: "Completed",
    count: mockCourses.filter(course => course.isCompleted).length,
  }
]


export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("ongoing");
   //greeting update
    const [greeting, setGreeting] = useState("");


     

    // user context
    const { user } = useContext(AuthContext)!;

    // Setting Greetings
    useEffect(() => {
  const hours = new Date().getHours();

  if (hours >= 5 && hours < 12) {
    setGreeting("Good Morning , ");
  } else if (hours >= 12 && hours < 18) {
    setGreeting("Good Afternoon , ");
  } else if (hours >= 18 && hours < 23) {
    setGreeting("Good Evening , ");
  } else {
    setGreeting("Hello Night Learner , ");
  }
}, []);


  const filteredCourses = mockCourses.filter((course) =>
    activeTab === "ongoing" ? !course.isCompleted : course.isCompleted
  );

  const ongoingCount = mockCourses.filter((c) => !c.isCompleted).length;
  const completedCount = mockCourses.filter((c) => c.isCompleted).length;


  return (

    <div className="page-container container mx-auto flex flex-col gap-6 my-6">
      {/* Header */}
      {/* <div className="flex justify-between items-center my-10">
        <div>
          <h1 className="text-3xl text-[var(--foreground)] mb-2">My Courses</h1>
          <p className="text-[var(--accent)]">
            Continue your learning journey or explore completed courses
          </p>
        </div >
        <Button className="bg-primary hover:bg-[var(--primary)]/90 text-[var(--foreground)] px-4 py-2">
          <Plus className="mr-1"/>
          Add New Course
        </Button>
      </div> */}
      <div className="rounded-lg p-10 w-full primary-grad  max-sm:p-5">
        <div className="mb-7 max-md:mb-10">
 <h1 className="text-4xl font-medium mb-2"> {greeting}<span className="text-[var(--primary)]">{user?.fullName?.split(" ")[0]}</span> </h1>   
        <h4 className="text-[var(--primary)] text-xl">What are we learning today?</h4>
        </div>
        {/* previous Course continuation */}
        <div className="flex items-center gap-4 max-md:flex-col max-md:items-start max-md:gap-2">
          <Button><span><CirclePlay /></span><span>Continue Learning</span></Button>
          <div className="flex items-center text-[var(--primary)]  cursor-pointer hover:brightness-80 transition-all duration-200 max-md:text-sm">
            <Clock size={16} className="mr-2" />
            <div className="flex items-center">
              <span>Next</span>
              <StepForward size={13} className="mr-2 ml-1" fill="var(--primary)" />
              <span>Next topic title</span>
            </div>
            <Dot />
            <span>65% Complete</span>
          </div>

        </div>
      </div>
      {/* Your courses and add new btn */}
      <div className="flex items-center justify-between ">
        <h3 className="text-xl">Your Courses</h3>
        <Button variant="outline">
          <Plus size={15} />
          <span > Add new course</span>
        </Button>
      </div>
      <div>
        {/* Toggle Pills */}
        <div className="flex  mb-6">
          <Toggle tabList={courseNavOpts} activeTab="ongoing" onToggle={(done) => (setActiveTab(done))} />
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