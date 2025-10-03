"use client";

import { createContext, useContext } from "react";
import { Button } from "./../../../../../components/ui/Button";
import { Card, CardContent } from "./../../../../../components/ui/card";
import { Clock, Play, BookOpen, ChevronLeft, ChevronRight, CircleCheckBig, RotateCcw, Award, Target } from "lucide-react";
import { Loader } from "@/components/ui/loader";
import { usePathname, useRouter } from "next/navigation";
import CourseContext from "@/contexts/courseContext";
import QuizContext from "@/contexts/quizContext";

export default function QuizPage() {
    const router = useRouter();
    const pathname = usePathname();
    // course contexts
    const { currentContent, handleCourseNavigation, navigationDirections } = useContext(CourseContext)!;

    // quiz contexts
    const { quizData, isLoading } = useContext(QuizContext)!;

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
                        <div className="flex items-center justify-end p-2 font-semibold">
                            Status: {quizData.isPassed ? <span className="text-green-600 font-medium">Pass</span> : <span className="text-amber-600 font-medium">Fail</span>}
                        </div>
                        {/* info in cards */}
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div className="p-8 bg-primary/10 rounded-lg border-1 border-primary/20  ">
                                    <div className="flex items-center justify-center mb-2">
                                        <BookOpen className="w-6 h-6 text-primary" />
                                    </div>
                                    <p className="text-sm text-muted-foreground">Questions</p>
                                    <p className="text-xl">{quizData.questionsCounts}</p>
                                </div>

                                <div className="p-8 bg-primary/10 rounded-lg border-1 border-primary/20  ">
                                    <div className="flex items-center justify-center mb-2 bg-[#2a3f8d]">
                                        <Clock className="w-6 h-6 text-primary" />
                                    </div>
                                    <p className="text-sm text-muted-foreground">Duration</p>
                                    <p className="text-xl">{quizData.completionTime / 60} min</p>
                                </div>
                            </div>

                            <div className="p-6 bg-primary/5 rounded-lg border border-primary/20">
                                <span className='text-[var(--primary)]'><BookOpen className="w-6 h-6 text-primary"/></span>
                                <h2>Test Instructions</h2>
                                <div className="flex flex-wrap items-center justify-center gap-6 mt-4">
                                    <ul className="lg:text-md text-sm text-muted-foreground space-y-1">
                                        <li>
                                            <span><CircleCheckBig className="text-green-600" /></span> All questions are displayed in a scrollable form
                                        </li>
                                        <li>
                                            <span><CircleCheckBig className="text-green-600" /></span>You can answer questions in any order
                                        </li>
                                        <li>
                                            <span><CircleCheckBig className="text-green-600" /></span> Review your answers before submission
                                        </li>
                                    </ul>

                                    <ul className="lg:text-md text-sm text-muted-foreground space-y-1">
                                        <li>
                                            <span><RotateCcw className="text-[var-{--primary}] " /></span> Unlimited attempts available
                                        </li>
                                        <li>
                                            <span><Award className="text-[#ff6900]" /></span>Your best score will be recorded
                                        </li>
                                        <li>
                                            <span><Target className="text-[#2b7fff] " /></span> Aim to beat your previous score of ${quizData?.bestScore}%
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
