"use client";

import { createContext, useContext } from "react";
import { Button } from "./../../../../../components/ui/Button";
import { Card, CardContent } from "./../../../../../components/ui/card";
import { Clock, Play, BookOpen, ChevronLeft, ChevronRight, CircleCheckBig, RotateCcw, Award, Target, Info, RefreshCcw } from "lucide-react";
import { Loader } from "@/components/ui/loader";
import { usePathname, useRouter } from "next/navigation";
import CourseContext from "@/contexts/courseContext";
import QuizContext from "@/contexts/quizContext";

export default function QuizPage() {
    const router = useRouter();
    const pathname = usePathname();

    // Mock Course Context
    const mockCourseContext = {
        currentContent: {
            title: "Mock Quiz: JavaScript Basics",
            description: "This quiz will test your understanding of JavaScript fundamentals, including variables, functions, and DOM manipulation."
        },
        handleCourseNavigation: (direction: "next" | "prev") => {
            console.log(`Navigating ${direction} in mock course`);
        },
        navigationDirections: {
            prev: true,
            next: true,
        },
    };

    // Mock Quiz Context
    const mockQuizContext = {
        isLoading: false,
        quizData: {
            isPassed: true,
            questionsCounts: 15,
            completionTime: 900, // 15 minutes
            bestScore: 85,
            attempts: 3, // DO CHECK THIS ONCE!!
        },
    };



    // course contexts
    const { currentContent, handleCourseNavigation, navigationDirections } = mockCourseContext!;

    // quiz contexts
    const { quizData, isLoading } = mockQuizContext!;

    return (
        <div className="w-full mx-auto h-full ">
            {/* Header */}
            < div className="p-6 border-b border-border" >
                <div className="max-w-5xl mx-auto">
                    <div className="flex items-center justify-between mb-4 max-md:flex-col-reverse max-md:items-start max-md:gap-4">
                        <div className="flex-1">
                            <h1 className="text-2xl text-foreground mb-1">{currentContent?.title}</h1>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                                {currentContent?.description}
                            </p>
                        </div>
                        <div className="flex items-center gap-2 max-md:w-full max-md:justify-end">
                            <Button variant="outline" disabled={!navigationDirections.prev || !currentContent} onClick={() => handleCourseNavigation('prev')}>
                                <ChevronLeft className="w-4 h-4 mr-1" />
                                Previous
                            </Button>
                            <Button variant="outline" disabled={!navigationDirections.next || !currentContent} onClick={() => handleCourseNavigation('next')}>
                                Next
                                <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div >
            <div className="px-6">
                {isLoading &&
                    <div className="flex items-center gap-3 p-6 bg-[var(--card)] rounded-md my-5 justify-center max-w-5xl mx-auto">
                        <Loader />
                        <div>Loading your personalized quiz...</div>
                    </div>
                }
                {quizData &&
                    <Card className="mx-auto max-w-7xl mt-6 pt-6">
                        {/* status */}
                        <div className="flex items-center justify-end gap-2 px-8 font-semibold">
                            <span>Status:</span>{quizData.isPassed ? <span className="text-green-600 font-medium"> Pass</span> : <span className="text-amber-600 font-medium"> Fail</span>}
                        </div>
                        {/* info in cards */}
                        <CardContent className="space-y-6">
                            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-4 text-center">
                                <div className="p-8 bg-primary/5 rounded-xl border-1 border-primary/20 flex items-center justify-between gap-6 ">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Questions</p>
                                        <p className="text-xl font-semibold">{quizData.questionsCounts}</p>
                                    </div>
                                    <div className="flex items-center justify-center bg-[#702e8a82] h-12 w-12 rounded-xl">
                                        <BookOpen className="w-6 h-6 text-primary"/>
                                    </div>
                                </div>

                                <div className="p-8 bg-[#2b23592c] rounded-xl border-1 border-primary/20 flex items-center justify-between gap-6 ">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Duration</p>
                                        <p className="text-xl font-semibold">{quizData.completionTime / 60} min</p>
                                    </div>
                                    <div className="flex items-center justify-center bg-[#2a3f8d82] h-12 w-12 rounded-xl">
                                        <Clock className="w-6 h-6 text-[#155dfc]" />
                                    </div>
                                </div>

                                <div className="p-8 bg-[#00a63d0d] rounded-xl border-1 border-primary/20 flex items-center justify-between gap-6">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Attempts</p>
                                        <p className="text-xl font-semibold">{quizData.attempts} </p>
                                    </div>
                                    <div className="flex items-center justify-center bg-[#00a63d38] h-12 w-12 rounded-xl">
                                        <RefreshCcw className="w-6 h-6 text-[#00a63e]" />
                                    </div>
                                </div>

                                <div className="p-8 bg-[#d0870009] rounded-xl border-1 border-primary/20 flex items-center justify-between gap-6">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Best Score</p>
                                        <p className="text-xl font-semibold">{quizData.bestScore} %</p>
                                    </div>
                                    <div className="flex items-center justify-center bg-[#d0870033] h-12 w-12 rounded-xl">
                                        <Target className="w-6 h-6 text-[#d08700]" />
                                    </div>
                                </div>
                            </div>

                            {/* topics covered */}
                            <div className="p-6 bg-primary/5 rounded-lg border border-primary/20">
                                <div className="flex items-center gap-2 text-lg font-semibold">
                                    <span className='text-[var(--primary)]'><BookOpen className="w-6 h-6 text-primary" /></span>
                                    <h2>Topics Covered</h2>
                                </div>
                                <div className="grid lg:grid-cols-2 sm:grid-cols-1 mt-4">
                                    <ul className="lg:text-md text-sm text-muted-foreground space-y-1 list-disc pl-0 ml-6 ">
                                        <li className="mb-2">
                                            All questions are displayed in a scrollable form
                                        </li>
                                        <li className="mb-2">
                                            You can answer questions in any order
                                        </li>
                                        <li className="mb-2">
                                            Review your answers before submission
                                        </li>
                                    </ul>

                                    <ul className="lg:text-md text-sm text-muted-foreground space-y-1 list-disc pl-0 ml-6 ">
                                        <li className="mb-2">
                                            Unlimited attempts available
                                        </li>
                                        <li className="mb-2">
                                            Your best score will be recorded
                                        </li>
                                        <li className="mb-2">
                                            Aim to beat your previous score of ${quizData?.bestScore}%
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            {/* test instruction */}
                            <div className="p-6 bg-primary/5 rounded-lg border border-primary/20">
                                <div className="flex items-center gap-2 text-lg font-semibold">
                                    <span className='text-[var(--primary)]'><Info className="w-6 h-6 text-primary" /></span>
                                    <h2>Test Instructions</h2>
                                </div>
                                <div className="grid lg:grid-cols-2 sm:grid-cols-1 mt-4">
                                    <ul className="lg:text-md text-sm text-muted-foreground space-y-1">
                                        <li className="flex items-center gap-2">
                                            <span><CircleCheckBig className="text-green-600" size={15} /></span> All questions are displayed in a scrollable form
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span><CircleCheckBig className="text-green-600" size={15} /></span>You can answer questions in any order
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span><CircleCheckBig className="text-green-600" size={15} /></span> Review your answers before submission
                                        </li>
                                    </ul>

                                    <ul className="lg:text-md text-sm text-muted-foreground space-y-1">
                                        <li className="flex items-center gap-2">
                                            <span><RefreshCcw className="text-[var-{--primary}] " size={15} /></span> Unlimited attempts available
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span><Award className="text-[#ff6900]" size={15} /></span>Your best score will be recorded
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span><Target className="text-[#2b7fff] " size={15} /></span> Aim to beat your previous score of ${quizData?.bestScore}%
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <Button
                                className="lg:w-[30vw] min-h-16 mx-auto w-full bg-primary hover:bg-primary/90 text-primary-foreground flex  justify-center"
                                onClick={() => router.push(pathname + '/test?tab=attempt')}
                            >
                                <Play className="w-5 h-5 " />
                                Start Quiz
                            </Button>

                        </CardContent>
                    </Card>
                }
            </div>

        </div>
    );
}
