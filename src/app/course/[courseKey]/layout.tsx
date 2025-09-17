"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Progress } from "../../../components/ui/progress";
import { Badge } from "../../../components/ui/badge";
import { useParams, useRouter } from "next/navigation";
import {
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    CircleDashed,
    GraduationCap,
    BookOpenText,
    NotebookText,
    Logs,
    BadgeCheck
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import axios from "axios";
import { ProtectedRoute } from "@/components/RouteMiddlewares";
import CourseContext, { CourseProvider } from "@/contexts/courseContext";

export default function CourseLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();

    // get course key
    const params = useParams();
    const courseKey = params.courseKey;
    const lectureKey = params.lectureKey;
    const quizKey = params.quizKey;

    // sidebar handler
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    const { contentList, courseData, currentContent, handleCourseNavigation, navigationDirections, progress, courseMap, setCourseMap, setProgress } = useContext(CourseContext)!;


    // collapsable interface
    const [openWeek, setOpenWeek] = useState<string | null>(null);
    const [openTopic, setOpenTopic] = useState<string | null>(null);

    // handle auto open
    useEffect(() => {
        if (!lectureKey && !quizKey) return;
        courseMap.forEach(week => {
            week.topics.forEach((topic: Record<string, any>) => {
                if (lectureKey) {
                    const lecture = topic.lectures.find((lec: Record<string, any>) => lec.key === lectureKey);
                    if (lecture) {
                        setOpenWeek(week.week_key);
                        setOpenTopic(topic.topic_key);
                    }
                }
                if (quizKey) {
                    if (topic.quiz.key === quizKey) {
                        setOpenWeek(week.week_key);
                        setOpenTopic(topic.topic_key);
                    }
                }
            })
        });
    }, [lectureKey, quizKey, courseMap]);

    // set the page title
    useEffect(() => {
        document.title = currentContent ? `${currentContent.title} | Quronest` : "Loading..."
    }, [currentContent]);

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-background flex">
                <React.Fragment>
                    {/* Left Sidebar */}
                    <div className={cn(`grid grid-rows-[auto_1fr] bg-card border-r border-border transition-all duration-300 overflow-x-hidden`, 'sticky top-[62px] max-lg:fixed z-40', sidebarCollapsed ? 'w-0 border-0' : 'w-100 h-[calc(100vh-60px)] max-sm:w-screen')}>
                        {!sidebarCollapsed &&
                            <>
                                {/* Sidebar Header */}
                                <div>
                                    <div className=" p-2 border-b border-border ">
                                        <div className="flex items-center justify-between">
                                            {!sidebarCollapsed && (
                                                <div className="flex items-center gap-3">
                                                    <h2 className="text-sm text-foreground line-clamp-2">{courseData?.title}</h2>
                                                </div>
                                            )}
                                            <Button
                                                variant="none"
                                                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                                                className=""
                                            >
                                                {sidebarCollapsed ? (
                                                    <ChevronRight className="w-4 h-4" />
                                                ) : (
                                                    <ChevronLeft className="w-4 h-4" />
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="p-4 border-b border-border">
                                        <div className="flex items-center justify-between mb-3">
                                            <h3 className="text-sm text-foreground">Progress</h3>
                                            <Badge variant="secondary" className="text-xs">
                                                {progress}%
                                            </Badge>
                                        </div>
                                        <Progress value={progress} className="mb-2" />
                                    </div>
                                </div>

                                {/* Sidebar Content */}
                                <div className="overflow-y-auto pb-4">
                                    {courseMap.map((week: Record<string, any>, index) => (
                                        <div key={index} className="bg-[var(--primary-transparent)] border-b border-border overflow-hidden">
                                            {/* week component */}
                                            <div className="p-3 cursor-pointer hover-active-effect" onClick={() => setOpenWeek(prev => prev === week.week_key ? null : week.week_key)}>
                                                <div className="flex items-center justify-between gap-2">
                                                    <div className="font-bold text-[var(--primary)] text-lg">Week {week.week_number}</div>
                                                    <ChevronDown size={15} className={cn(week.week_key === openWeek ? 'rotate-180' : 'rotate-0', 'transition-all duration-400')} />
                                                </div>
                                                <div className="line-clamp-1">Error handeling and others.</div>
                                            </div>

                                            <div className={cn(week.week_key === openWeek ? 'max-h-[100em]' : 'max-h-[0em]', 'transition-all duration-400')}>
                                                {week.topics.map((topic: Record<string, any>, index2: number) => (
                                                    <div key={index2} className=" bg-[var(--card)] mb-1 cursor-pointer overflow-hidden">
                                                        {/* topic component */}
                                                        <div key={index2} className="flex justify-between gap-2 p-3 hover-active-effect" onClick={() => setOpenTopic(prev => prev === topic.topic_key ? null : topic.topic_key)}>
                                                            <div className="flex gap-2">
                                                                <span><NotebookText size={18} color="var(--primary)" /></span>
                                                                <div className="line-clamp-2">{topic.topic_title}</div>
                                                            </div>
                                                            <ChevronDown size={15} className={cn(topic.topic_key === openTopic ? 'rotate-180' : 'rotate-0', 'transition-all duration-400')} />
                                                        </div>

                                                        <div className={cn(topic.topic_key === openTopic ? 'max-h-[100em] pb-3' : 'max-h-[0em]', 'transition-all duration-400')}>
                                                            {/* Lecture component  */}
                                                            {topic.lectures.map((lecture: Record<string, any>, index3: number) => (
                                                                <div
                                                                    key={lecture.key || index3}
                                                                    className={cn("flex items-center gap-2 p-3 hover-active-effect hover:bg-[#5820c01e]", lecture.key === currentContent?.key && 'bg-[#5820c01e]')}
                                                                    onClick={() => router.push(`/course/${courseKey}/lecture/${lecture.key}`)}
                                                                >
                                                                    <span className="flex items-center justify-center w-6 h-6">
                                                                        {lecture?.isCompleted
                                                                            ? <BadgeCheck className="w-5 h-5 text-green-400" strokeWidth={2} />
                                                                            : <CircleDashed className="w-5 h-5" strokeWidth={2} color="var(--primary)" />
                                                                        }
                                                                    </span>
                                                                    <div>
                                                                        <h5 className="line-clamp-2">{lecture.label}</h5>
                                                                        <p className="text-sm text-[var(--primary)] flex items-center gap-1">
                                                                            <BookOpenText size={12} />
                                                                            <span>Lecture</span>
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                            {/* Quiz component */}
                                                            <div
                                                                className={cn("flex items-center gap-2 p-3 hover-active-effect hover:bg-[#5820c01e]", topic.quiz.key === currentContent?.key && 'bg-[#5820c01e]')}
                                                                onClick={() => router.push(`/course/${courseKey}/quiz/${topic.quiz.key}`)}
                                                            >
                                                                <span className="flex items-center justify-center w-6 h-6">
                                                                    <CircleDashed className="w-5 h-5" strokeWidth={2} color="var(--primary)" />
                                                                </span>
                                                                <div>
                                                                    <h5 className="text-md line-clamp-2">{topic.quiz.label}</h5>
                                                                    <p className="text-sm text-[var(--primary)] flex items-center gap-1">
                                                                        <GraduationCap size={12} />
                                                                        <span>Quiz</span>
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        }
                    </div>
                    {/* After collapse  */}
                    {sidebarCollapsed &&
                        <Button variant="outline" className="justify-center h-fit w-fit m-3 fixed z-40" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
                            <span>
                                <Logs size={20} />
                            </span>
                        </Button>
                    }
                </React.Fragment>

                <div className="flex-1 ">
                    <CourseProvider>
                        {children}
                    </CourseProvider>
                </div>
            </div >
        </ProtectedRoute>
    )
};
