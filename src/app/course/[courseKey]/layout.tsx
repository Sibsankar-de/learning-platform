"use client";

import React, { createContext, useEffect, useState } from "react";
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

interface CourseContextInterface {
    courseData: Record<string, any> | null;
    currentContent: Record<string, any> | null;
    contentList: Record<string, any>[];
    handleCourseNavigation: (type: string) => void;
    navigationDirections: { prev: boolean, next: boolean };
    setCourseMap: (map: Record<string, any>[]) => void;
    setProgress: (p: number) => void;
}

const CourseContext = createContext<CourseContextInterface | undefined>(undefined)


export default function CourseLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();

    // get course key
    const params = useParams();
    const courseKey = params.courseKey;
    const lectureKey = params.lectureKey;
    const quizKey = params.quizKey;

    // sidebar handler
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    // retrieve data
    const [courseDetails, setCourseDetails] = useState<Record<string, any> | null>(null);
    const [courseMap, setCourseMap] = useState<Record<string, any>[]>([]);
    const [progress, setProgress] = useState(0);


    // fetch course
    useEffect(() => {
        if (!courseKey) return;
        (async () => {
            try {
                await axios.get(`/api/course/get-course?courseKey=${courseKey}`)
                    .then(res => {
                        const course = res.data.data;
                        setCourseDetails(course);
                        setCourseMap(course.courseMap);
                        setProgress(course.percentCompleted);
                    });
            } catch (error) {
                router.push('/not-found');
            }
        })();
    }, [courseKey]);

    // create a content list
    const [contentList, setContentList] = useState<Record<string, any>[]>([]);
    useEffect(() => {
        if (!courseMap || courseMap?.length === 0) return;
        let list: Record<string, any>[] = [];
        courseMap.forEach(week => {
            week.topics.forEach((topic: Record<string, any>) => {
                topic.lectures.forEach((lec: Record<string, any>) => {
                    list.push({ ...lec, deadLine: week.completion_deadline })
                });
                list.push({ ...topic.quiz, deadLine: week.completion_deadline, type: 'quiz' });
            });
        });

        setContentList(list);
    }, [courseMap]);

    // set current content
    // selected content
    const [currentContent, setCurrentContent] = useState<Record<string, any> | null>(null);
    const [currentTopic, setCurrentTopic] = useState('');
    const [navigationDirections, setNavigationDirections] = useState({ prev: false, next: false });

    useEffect(() => {
        if (!contentList || contentList.length === 0 || (!lectureKey && !quizKey)) return;
        const contentIndex = contentList.findIndex(e => (e.key === lectureKey || e.key === quizKey));
        if (contentIndex !== -1) {
            let content = { ...contentList[contentIndex] };
            // set the topic and deadline
            courseMap.forEach((w: any) => {
                w.topics.forEach((t: any) => {
                    const lecInd = t.lectures.findIndex((lec: any) => lec.key === content.key)
                    if (lecInd || t.quiz.key === content.key) {
                        content.contentTopic = t.topic_title;
                        content.deadLine = w.completion_deadline;
                    }
                })
            })

            setCurrentContent(content);
            setNavigationDirections({ prev: contentIndex !== 0, next: contentIndex !== contentList.length - 1 });
        }
    }, [contentList, lectureKey, quizKey]);

    // course navigation handle -> prev and next
    const handleCourseNavigation = (type: string) => {
        if (!currentContent || contentList.length === 0) return;
        const currentContentIndex = contentList.findIndex(e => e.key === currentContent.key);
        // navigate to next or prev
        if (currentContentIndex !== -1) {
            let content;
            if (type === 'prev' && currentContentIndex !== 0) {
                content = contentList[currentContentIndex - 1];
            }
            else if (type === 'next' && currentContentIndex !== contentList.length - 1) {
                content = contentList[currentContentIndex + 1];
            }
            if (content) {
                const contentType = content?.type === 'quiz' ? 'quiz' : 'lecture';
                router.push(`/course/${courseKey}/${contentType}/${content.key}`);
            }
        }
    }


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
                                                    <h2 className="text-sm text-foreground line-clamp-2">{courseDetails?.title}</h2>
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
                    <CourseContext.Provider value={{ courseData: courseDetails, currentContent, contentList, handleCourseNavigation, navigationDirections, setCourseMap, setProgress }}>
                        {children}
                    </CourseContext.Provider>
                </div>
            </div >
        </ProtectedRoute>
    )
};

export { CourseContext }
