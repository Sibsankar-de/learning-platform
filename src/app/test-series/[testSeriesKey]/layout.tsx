"use client";

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/Button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/components/ui/utils';
import TestSeriesContext from '@/contexts/testSeriesContext';
import { BadgeCheck, ChevronDown, ChevronFirst, ChevronLast, CircleDashed, GraduationCap } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import React, { useContext, useEffect, useState } from 'react'

export default function TestSerieslayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();

    // get course key
    const params = useParams();
    const testSeriesKey = params.testSeriesKey;
    const quizKey = params.quizKey;

    // sidebar handler
    const [sidebarCollapsed, setSidebarCollapsed] = useState(window.innerWidth < 1024);

    const { testSeriesData, currentContent, progress, testMap } = useContext(TestSeriesContext)!;


    // collapsable interface
    const [openTopic, setOpenTopic] = useState<string | null>(null);

    // handle auto open
    useEffect(() => {
        if (!quizKey) return;
        testMap.forEach(topic => {
            if (quizKey) {
                const test = topic.tests.find((test: Record<string, any>) => test.key === quizKey);
                if (test) {
                    setOpenTopic(topic.topic_key);
                }
            }
        });
    }, [quizKey, testMap]);

    // handle topic navigation
    const handleTopicNavigation = (type: string, key: string) => {
        if (!key || !type || !testSeriesKey) return;
        router.push(`/test-series/${testSeriesKey}/${type}/${key}`);
        // collapse the side bar for tablet and mobile devices
        if (window.innerWidth < 1024)
            setSidebarCollapsed(true);
    }

    // set the page title
    useEffect(() => {
        document.title = currentContent ? `${currentContent.title} | Quronest` : "Loading..."
    }, [currentContent]);

    return (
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
                                                <h2 className="text-sm text-foreground line-clamp-2">{testSeriesData?.title}</h2>
                                            </div>
                                        )}
                                        <Button
                                            variant="none"
                                            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                                            tooltip="Collapse test map"
                                        >
                                            <ChevronFirst className="w-4 h-4" />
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
                                {testMap.map((topic: Record<string, any>, index) => (
                                    <div key={index} className="bg-[var(--primary-transparent)] border-b border-border overflow-hidden">
                                        {/* topic component */}
                                        <div className="p-3 cursor-pointer hover-active-effect" onClick={() => setOpenTopic(prev => prev === topic.topic_key ? null : topic.topic_key)}>
                                            <div className="flex items-center justify-between gap-2">
                                                <div className="font-bold text-[var(--primary)] text-lg">Test set {index + 1}</div>
                                                <ChevronDown size={15} className={cn(topic.topic_key === openTopic ? 'rotate-180' : 'rotate-0', 'transition-all duration-400')} />
                                            </div>
                                            <div className="line-clamp-1">{topic.topic_title}</div>
                                        </div>

                                        <div className={cn(topic.topic_key === openTopic ? 'max-h-[100em] pb-3' : 'max-h-[0em]', 'transition-all duration-400')}>
                                            {/* test component  */}
                                            {topic.tests.map((test: Record<string, any>, index3: number) => (
                                                <div
                                                    key={test.key || index3}
                                                    className={cn("flex items-center gap-2 p-3 hover-active-effect hover:bg-[#5820c01e] cursor-pointer", test.key === currentContent?.key && 'bg-[#5820c01e]')}
                                                    onClick={() => handleTopicNavigation('quiz', test.key)}
                                                >
                                                    <span className="flex items-center justify-center w-6 h-6">
                                                        {test?.isCompleted
                                                            ? <BadgeCheck className="w-5 h-5 text-green-400" strokeWidth={3} />
                                                            : <CircleDashed className="w-5 h-5" strokeWidth={2} color="var(--primary)" />
                                                        }
                                                    </span>
                                                    <div>
                                                        <h5 className="line-clamp-2">{test.label}</h5>
                                                        <p className="text-sm text-[var(--primary)] flex items-center gap-1">
                                                            <GraduationCap size={12} />
                                                            <span>Quiz</span>
                                                        </p>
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
                    <Button
                        variant="outline"
                        className="justify-center h-fit w-fit !border-l-0 border-t-0 px-2 fixed z-40 rounded-none rounded-br-md"
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                        tooltip="Expand test map"
                    >
                        <span>
                            <ChevronLast size={20} />
                        </span>
                    </Button>
                }
            </React.Fragment >

            <div className="flex-1 ">
                {children}
            </div>
        </div >
    )
}
