"use client";


import { useEffect } from "react";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent } from "../../../components/ui/card";
import { Progress } from "../../../components/ui/progress";
import { useRouter } from "next/navigation";
import { Clock, TrendingUp, Video, HelpCircle, FileText, Play, StepForward } from "lucide-react";
import { time } from "console";


export default function CourseOverviewPage() {
    const router = useRouter();

    const testSeriesData= {
        testSeriesKey: "zsjhygiusbf",
        title:" Lorem ipsum dolor sit amet.",
        description:" Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sapiente veritatis labore expedita quod ad temporibus.",
        thumbnail: {
            type: String
        },
        level: {
            type: String,
        },
        totalDurationDays: {
            type: Number,
            default: 0
        },
        totalTests: {
            type: Number,
            default: 0
        },
        contentCounts: {
            quizzes: 16,
            assessments: {
                type: Number,
                default: 0
            },
            exercises: {
                type: Number,
                default: 0
            },
            total: 16
        },
        completedContentCounts: {
            quizzes: {
                type: Number,
                default: 0
            },
            assessments: {
                type: Number,
                default: 0
            },
            exercises: {
                type: Number,
                default: 0
            },
            total: {
                type: Number,
                default: 0
            }
        },
        lastCompletedContent: {
            id: {
                default: 123
            },
            key: {
                type: String
            },
            label: {
                type: String
            },
            date: {
                type: Date,
            }
        },
        nextContent: {
            key: {
                type: String
            },
            label: "Lorem, ipsum dolor.",
            contentType: {
                type: String,
                enum: ['quiz', 'assessment']
            }
        },
        tags: {
            type: [String],
            default: []
        },
        isCompleted: false,
        percentCompleted: 48,
        timeSpent: "5h 30m"
    };

    // set the page title
    useEffect(() => {
        document.title = testSeriesData ? `${testSeriesData.title} | Quronest` : "Loading..."
    }, [testSeriesData]);

    return (
        <div className="min-h-screen flex">
            {/* Main Content */}
            <div className="flex-1 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 py-8 h-full">

                    {/* Course Header Card */}
                    <Card className="mb-10 border-primary/40">
                        <CardContent className="p-8 max-sm:p-3">
                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                                <div className="flex-1">
                                    <h2 className="text-4xl mb-4 font-semibold text-primary">{testSeriesData?.title}</h2>
                                    <p className="text-muted-foreground max-w-6xl leading-relaxed">{testSeriesData?.description}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Course Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-purple-500/5">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground mb-1">Overall Progress</p>
                                        <p className="text-2xl text-primary">{testSeriesData?.percentCompleted}%</p>
                                    </div>
                                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                                        <TrendingUp className="w-6 h-6 text-primary" />
                                    </div>
                                </div>
                                <Progress value={testSeriesData?.percentCompleted} className="mt-3" />
                            </CardContent>
                        </Card>

                        <Card className="border-primary/20 bg-gradient-to-br from-green-500/5 to-blue-500/5">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground mb-1">Total Tests</p>
                                        <p className="text-2xl text-green-600">{testSeriesData?.contentCounts.quizzes}</p>
                                    </div>
                                    <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                                        <HelpCircle className="w-6 h-6 text-green-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-primary/20 bg-gradient-to-br from-amber-500/5 to-primary/5">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground mb-1">Time Invested</p>
                                        <p className="text-2xl text-amber-600">{testSeriesData?.timeSpent}</p>
                                    </div>
                                    <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                                        <Clock className="w-6 h-6 text-amber-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* topics covered */}

                    <div className="flex items-center justify-center w-full my-10">
                        <div className="flex items-center text-[var(--primary)]  cursor-pointer hover:brightness-80 transition-all duration-200 max-md:text-sm border-border border-1 p-3 rounded-md w-fit">
                            <Clock size={16} className="mr-2" />
                            <span>Next</span>
                            <StepForward size={13} className="mr-2 ml-1" fill="var(--primary)" />
                            <span>{testSeriesData?.nextContent.label}</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button
                            className="bg-primary hover:bg-primary/90 px-8 hover:scale-105 transition-all duration-300"
                            onClick={() => router.push(`/course/${testSeriesData?.testSeriesKey}/${testSeriesData?.nextContent.contentType}/${testSeriesData?.nextContent.key}`)}
                        >
                            <Play className="w-5 h-5 mr-2" />
                            Continue Learning
                        </Button>

                        <Button
                            className="bg-primary hover:bg-primary/90 px-8 hover:scale-105 transition-all duration-300"
                            onClick={() => router.push(`/insights/${testSeriesData?.testSeriesKey}`)}
                        >
                            <Play className="w-5 h-5 mr-2" />
                            View Insights
                        </Button>

                        {testSeriesData?.isCompleted &&
                            <Button variant="outline" className="border-primary/30 hover:bg-primary/5 px-8 hover:scale-105 transition-all duration-300">
                                <FileText className="w-5 h-5 mr-2" />
                                View Certificate
                            </Button>
                        }
                    </div>
                </div>
            </div>
        </div>
    );
}
