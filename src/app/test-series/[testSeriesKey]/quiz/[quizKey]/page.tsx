"use client";

import { useContext } from "react";
import { Button } from "./../../../../../components/ui/Button";
import { Card, CardContent } from "./../../../../../components/ui/card";
import { Clock, Play, BookOpen, ChevronLeft, ChevronRight, CircleCheckBig, Award, Target, Info, RefreshCcw } from "lucide-react";
import { Loader } from "@/components/ui/loader";
import { usePathname, useRouter } from "next/navigation";
import QuizContext from "@/contexts/quizContext";
import TestSeriesContext from "@/contexts/testSeriesContext";
import { Badge } from "@/components/ui/badge";

export default function QuizPage() {
    const router = useRouter();
    const pathname = usePathname();

    // test contexts
    const { currentContent, handleTestNavigation, navigationDirections } = useContext(TestSeriesContext)!;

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
                            <Button variant="outline" disabled={!navigationDirections.prev || !currentContent} onClick={() => handleTestNavigation('prev')}>
                                <ChevronLeft className="w-4 h-4 mr-1" />
                                Previous
                            </Button>
                            <Button variant="outline" disabled={!navigationDirections.next || !currentContent} onClick={() => handleTestNavigation('next')}>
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
                    <div className="max-w-7xl mx-auto px-6 py-8 h-full">
                        {/* status */}
                        {quizData?.isAttempted && <div className="flex justify-end">
                            <Badge variant={'outline'} className="text-md p-2">
                                <span>Current status:</span>{quizData.isPassed ? <span className="text-green-600"> Passed</span> : <span className="text-amber-600 font-medium"> Failed</span>}
                            </Badge>
                        </div>}
                        {/* info in cards */}
                        <div className="space-y-6 mt-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                <Card className="border-primary/20 bg-gradient-to-br from-amber-500/5 to-primary/5">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-muted-foreground">Questions</p>
                                                <p className="text-xl font-semibold">{quizData.questionsCounts}</p>
                                            </div>
                                            <div className="flex items-center justify-center bg-[#702e8a82] h-12 w-12 rounded-xl">
                                                <BookOpen className="w-6 h-6 text-primary" />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="border-primary/20 bg-gradient-to-br from-green-500/5 to-blue-500/5">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-muted-foreground">Duration</p>
                                                <p className="text-xl font-semibold">{quizData.completionTime / 60} min</p>
                                            </div>
                                            <div className="flex items-center justify-center bg-[#2a3f8d82] h-12 w-12 rounded-xl">
                                                <Clock className="w-6 h-6 text-[#155dfc]" />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="border-primary/20 bg-gradient-to-br from-amber-500/5 to-primary/5">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-muted-foreground">Attempts</p>
                                                <p className="text-xl font-semibold">{quizData.numberOfAttempts} </p>
                                            </div>
                                            <div className="flex items-center justify-center bg-[#00a63d38] h-12 w-12 rounded-xl">
                                                <RefreshCcw className="w-6 h-6 text-[#00a63e]" />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="border-primary/20 bg-gradient-to-br from-amber-500/5 to-primary/5">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-muted-foreground">Best Score</p>
                                                <p className="text-xl font-semibold">{quizData.bestScore}</p>
                                            </div>
                                            <div className="flex items-center justify-center bg-[#d0870033] h-12 w-12 rounded-xl">
                                                <Target className="w-6 h-6 text-[#d08700]" />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* topics covered */}
                            <div className="p-6 bg-primary/5 rounded-lg border border-primary/20">
                                <div className="flex items-center gap-2 text-lg font-semibold">
                                    <span className='text-[var(--primary)]'><BookOpen className="w-6 h-6 text-primary" /></span>
                                    <h2>Topics Covered</h2>
                                </div>
                                <div className="grid lg:grid-cols-2 sm:grid-cols-1 mt-4">
                                    <ul className="lg:text-md text-sm text-muted-foreground space-y-1 list-disc pl-0 ml-6 ">
                                        {currentContent?.covered_concepts?.map((topic: string, index: number) =>
                                            currentContent?.covered_concepts.length / 2 >= index && (
                                                <li key={index} className="mb-2">
                                                    {topic}
                                                </li>
                                            ))}
                                    </ul>

                                    <ul className="lg:text-md text-sm text-muted-foreground space-y-1 list-disc pl-0 ml-6 ">
                                        {currentContent?.covered_concepts?.map((topic: string, index: number) =>
                                            currentContent?.covered_concepts.length / 2 < index && (
                                                <li key={index} className="mb-2">
                                                    {topic}
                                                </li>
                                            ))}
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
                                            <span><RefreshCcw className="text-yellow-600 " size={15} /></span> Unlimited attempts available
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span><Award className="text-[#ff6900]" size={15} /></span>Your best score will be recorded
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span><Target className="text-[#2b7fff] " size={15} /></span> Aim to {quizData.bestScore === 100 ? "maintain" : "beat"} your previous score of {quizData?.bestScore}
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            {/* start test button */}
                            <div className="py-4 sticky bottom-0 bg-[var(--background)] mt-4">
                                <Button
                                    className="lg:w-[30vw] min-h-13 mx-auto w-full bg-primary hover:bg-primary/90 text-primary-foreground flex  justify-center"
                                    onClick={() => router.push(pathname + '/test?tab=attempt')}
                                >
                                    <Play className="w-5 h-5 " />
                                    {quizData?.isAttempted ? "Retake Quiz" : "Start Quiz"}
                                </Button>
                            </div>
                        </div>
                    </div>
                }
            </div>

        </div>
    );
}
