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
import axios from "axios";
import { Loader } from "@/components/ui/loader";
import { useRouter } from "next/navigation";
import { HomeAuthRoute } from "@/components/RouteMiddlewares";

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
    value: "Ongoing"
  },
  {
    key: "completed",
    value: "Completed"
  }
]


export default function Home() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>("ongoing");
  //greeting update
  const [greeting, setGreeting] = useState("");
  const [greetingMessage, setGreetingMessage] = useState("");

  // user context
  const { user, isAuthenticated } = useContext(AuthContext)!;

  // Setting Greetings
  useEffect(() => {
    const hours = new Date().getHours();

    if (hours >= 5 && hours < 12) {
      setGreeting("Good Morning , ");
      setGreetingMessage("Let’s make today count!");
    } else if (hours >= 12 && hours < 18) {
      setGreeting("Good Afternoon , ");
      setGreetingMessage("Hope your day's going great so far ");
    } else if (hours >= 18 && hours < 23) {
      setGreeting("Good Evening , ");
      setGreetingMessage("Let’s wrap the day with growth");
    } else {
      setGreeting("Hello Night Learner , ");
      setGreetingMessage("Knowledge shines brightest at night");
    }
  }, []);


  const filteredCourses = mockCourses.filter((course) =>
    activeTab === "ongoing" ? !course.isCompleted : course.isCompleted
  );

  // fetch courses
  const [courseList, setCourseList] = useState<Record<string, any>[] | null>(null);
  useEffect(() => {
    if (!user || !isAuthenticated) return;
    (async () => {
      try {
        setCourseList(null);
        await axios.get(`/api/course/get-list?filter=${activeTab}`)
          .then(res => {
            const list = res.data.data;
            setCourseList(list);
          })
      } catch (error) {

      }
    })();

  }, [activeTab, user, isAuthenticated]);

  // continue content
  const continueContent = (courseList && courseList?.length > 0) ? courseList[0] : null;


  // set the page title
  useEffect(() => {
    document.title = "Quronest | Home";
  }, []);


  return (
    <HomeAuthRoute>
      <div className="page-container container mx-auto flex flex-col gap-6 my-6">

        {/* Header */}
        <div className="rounded-lg p-10 w-full primary-grad  max-sm:p-5">
          <div className="mb-7 max-md:mb-10">
            <h1 className="text-4xl font-medium mb-2"> {greeting}<span className="text-[var(--primary)]">{user?.fullName?.split(" ")[0]}</span> </h1>
            <h4 className="text-[var(--primary)] text-xl">{greetingMessage}</h4>
          </div>
          {/* previous Course continuation */}
          {continueContent &&
            <div className="flex items-center gap-4 max-md:flex-col max-md:items-start max-md:gap-2">
              <Button><span><CirclePlay /></span><span>Continue Learning</span></Button>
              <div className="flex items-center text-[var(--primary)]  cursor-pointer hover:brightness-80 transition-all duration-200 max-md:text-sm">
                <Clock size={16} className="mr-2" />
                <div className="flex items-center">
                  <span>Next</span>
                  <StepForward size={13} className="mr-2 ml-1" fill="var(--primary)" />
                  <span className="line-clamp-1">{continueContent?.title}</span>
                </div>
                <Dot />
                <span>{continueContent?.percentCompleted || 0}% Complete</span>
              </div>
            </div>
          }
        </div>
        {/* Your courses and add new btn */}
        <div className="flex items-center justify-between ">
          <h3 className="text-xl">Your Courses</h3>
          <Button variant="outline" onClick={() => router.push('/assistant?tab=create&mode=course')}>
            <Plus size={15} />
            <span >Start new course</span>
          </Button>
        </div>
        <div>
          {/* Toggle Pills */}
          <div className="flex  mb-6">
            <Toggle tabList={courseNavOpts} activeTab="ongoing" onToggle={(done) => (setActiveTab(done))} />
          </div>

          {/* Blank and loader */}
          {courseList === null &&
            <div className="flex items-center justify-center gap-5">
              <Loader />
              <span className="text-[var(--text-light)]">Loading courses...</span>
            </div>
          }

          {courseList?.length === 0 &&
            <div className="flex flex-col items-center justify-center gap-4 mt-10">
              <div>
                {activeTab === 'completed'
                  ? "You don't have any completed courses!"
                  : "You don't have any ongoing courses!"
                }
              </div>
              <Button className="h-15 sm:w-[30em] w-full justify-center text-lg" onClick={() => router.push('/assistant?tab=create&mode=course')}>
                <Plus size={18} />
                Create new course
              </Button>
            </div>
          }

          {/* Course Cards */}
          <div className="flex flex-col w-100%  gap-4">
            {courseList?.map((course, index) => (
              <CourseCard key={index} course={course} />
            ))}
          </div>
        </div>
      </div>
    </HomeAuthRoute>
  );
}