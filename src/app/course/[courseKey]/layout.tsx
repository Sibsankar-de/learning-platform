"use client";

import React, { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Progress } from "../../../components/ui/progress";
import { Badge } from "../../../components/ui/badge";
import { useRouter } from "next/navigation";
import {
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    CircleDashed,
    GraduationCap,
    BookOpenText,
    NotebookText,
    Logs
} from "lucide-react";
import { cn } from "@/components/ui/utils";

// Mock course data
const mockCourseDetail = {
    id: 1,
    title: "Introduction to React Development",
    description: "Master the fundamentals of React.js and build modern, interactive web applications. This comprehensive course covers components, hooks, state management, and best practices for React development.",
    instructor: {
        name: "Sarah Johnson",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b2e5?w=100&h=100&fit=crop&crop=face",
        title: "Senior React Developer",
        rating: 4.9,
        students: 12543
    },
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop&crop=center",
    duration: "8 hours 30 minutes",
    totalLessons: 24,
    completedLessons: 15,
    progress: 65,
    rating: 4.8,
    totalRatings: 1247,
    enrolled: 8934,
    level: "Beginner",
    category: "Web Development",
    lastUpdated: "March 2024"
};

const mockData = {
    "course_title": "Machine Learning for Absolute Beginners",
    "course_description": "A foundational course introducing core machine learning concepts, algorithms, and practical applications through hands-on exercises and projects.",
    "duration_weeks": 3,
    "level": "Beginner",
    "weeks": [
        {
            "week_number": 1,
            "week_title": "Machine Learning Essentials",
            "topics": [
                {
                    "topic_title": "Introduction to AI & Machine Learning",
                    "key": "introduction-to-ai-machine-learning",
                    "lectures": [
                        {
                            "label": "What is Machine Learning? Real-world Applications",
                            "Key": "what-is-machine-learning-real-world-applications"
                        },
                        {
                            "label": "Types of Machine Learning: Supervised vs Unsupervised",
                            "Key": "types-of-machine-learning-supervised-vs-unsupervised"
                        },
                        {
                            "label": "Understanding Data in ML: Features and Labels",
                            "Key": "understanding-data-in-ml-features-and-labels"
                        }
                    ],
                    "quiz": {
                        "label": "ML Concepts Quiz",
                        "Key": "ml-concepts-quiz"
                    }
                },
                {
                    "topic_title": "Setting Up for ML",
                    "key": "setting-up-for-ml",
                    "lectures": [
                        {
                            "label": "Python Basics for ML (Jupyter Notebooks)",
                            "Key": "python-basics-for-ml-jupyter-notebooks"
                        },
                        {
                            "label": "Essential Libraries: NumPy and Pandas",
                            "Key": "essential-libraries-numpy-and-pandas"
                        },
                        {
                            "label": "Your First ML Project Walkthrough",
                            "Key": "your-first-ml-project-walkthrough"
                        }
                    ],
                    "quiz": {
                        "label": "Environment Setup Quiz",
                        "Key": "environment-setup-quiz"
                    }
                },
                {
                    "topic_title": "Data Fundamentals",
                    "key": "data-fundamentals",
                    "lectures": [
                        {
                            "label": "Data Preprocessing Techniques",
                            "Key": "data-preprocessing-techniques"
                        },
                        {
                            "label": "Handling Missing Values",
                            "Key": "handling-missing-values"
                        },
                        {
                            "label": "Basic Data Visualization",
                            "Key": "basic-data-visualization"
                        }
                    ],
                    "quiz": {
                        "label": "Data Handling Quiz",
                        "Key": "data-handling-quiz"
                    }
                }
            ],
            "key": "machine-learning-essentials"
        },
        {
            "week_number": 2,
            "week_title": "Core Machine Learning Algorithms",
            "topics": [
                {
                    "topic_title": "Supervised Learning Basics",
                    "key": "supervised-learning-basics",
                    "lectures": [
                        {
                            "label": "Understanding Regression vs Classification",
                            "Key": "understanding-regression-vs-classification"
                        },
                        {
                            "label": "Linear Regression Implementation",
                            "Key": "linear-regression-implementation"
                        },
                        {
                            "label": "Model Evaluation Metrics",
                            "Key": "model-evaluation-metrics"
                        }
                    ],
                    "quiz": {
                        "label": "Supervised Learning Quiz",
                        "Key": "supervised-learning-quiz"
                    }
                },
                {
                    "topic_title": "Classification Algorithms",
                    "key": "classification-algorithms",
                    "lectures": [
                        {
                            "label": "Logistic Regression Explained",
                            "Key": "logistic-regression-explained"
                        },
                        {
                            "label": "Decision Trees Basics",
                            "Key": "decision-trees-basics"
                        },
                        {
                            "label": "Model Training Process",
                            "Key": "model-training-process"
                        }
                    ],
                    "quiz": {
                        "label": "Classification Quiz",
                        "Key": "classification-quiz"
                    }
                },
                {
                    "topic_title": "Unsupervised Learning",
                    "key": "unsupervised-learning",
                    "lectures": [
                        {
                            "label": "Introduction to Clustering",
                            "Key": "introduction-to-clustering"
                        },
                        {
                            "label": "K-Means Algorithm",
                            "Key": "k-means-algorithm"
                        },
                        {
                            "label": "Dimensionality Reduction Concepts",
                            "Key": "dimensionality-reduction-concepts"
                        }
                    ],
                    "quiz": {
                        "label": "Unsupervised Learning Quiz",
                        "Key": "unsupervised-learning-quiz"
                    }
                }
            ],
            "key": "core-machine-learning-algorithms"
        },
        {
            "week_number": 3,
            "week_title": "Practical Applications & Next Steps",
            "topics": [
                {
                    "topic_title": "Real-world ML Implementation",
                    "key": "real-world-ml-implementation",
                    "lectures": [
                        {
                            "label": "Building an End-to-End ML Pipeline",
                            "Key": "building-an-end-to-end-ml-pipeline"
                        },
                        {
                            "label": "Common Pitfalls in ML Projects",
                            "Key": "common-pitfalls-in-ml-projects"
                        },
                        {
                            "label": "Model Deployment Basics",
                            "Key": "model-deployment-basics"
                        }
                    ],
                    "quiz": {
                        "label": "Implementation Quiz",
                        "Key": "implementation-quiz"
                    }
                },
                {
                    "topic_title": "Advancing Your ML Skills",
                    "key": "advancing-your-ml-skills",
                    "lectures": [
                        {
                            "label": "Introduction to Neural Networks",
                            "Key": "introduction-to-neural-networks"
                        },
                        {
                            "label": "Exploring Popular ML Libraries",
                            "Key": "exploring-popular-ml-libraries"
                        },
                        {
                            "label": "Choosing Your Next Learning Path",
                            "Key": "choosing-your-next-learning-path"
                        }
                    ],
                    "quiz": {
                        "label": "Advanced Concepts Quiz",
                        "Key": "advanced-concepts-quiz"
                    }
                },
                {
                    "topic_title": "Final Project Workshop",
                    "key": "final-project-workshop",
                    "lectures": [
                        {
                            "label": "Project Requirements Analysis",
                            "Key": "project-requirements-analysis"
                        },
                        {
                            "label": "Data Collection & Preparation",
                            "Key": "data-collection-preparation"
                        },
                        {
                            "label": "Model Building & Evaluation",
                            "Key": "model-building-evaluation"
                        }
                    ],
                    "quiz": {
                        "label": "Project Checkpoint",
                        "Key": "project-checkpoint"
                    }
                }
            ],
            "key": "practical-applications-next-steps"
        }
    ],
    "final_assessment": {
        "label": "Complete Machine Learning Project with Report",
        "Key": "complete-machine-learning-project-with-report"
    },
    "totalLectures": 27,
    "totalQuizzes": 9
}


export default function CourseLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [currentLesson, setCurrentLesson] = useState(4);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    // retrieve data
    const [courseDetails, setCourseDetails] = useState<Record<string, any> | null>(mockData);
    const [courseMap, setCourseMap] = useState<Record<string, any>[]>(mockData.weeks);

    // collapsable interface
    const [openWeek, setOpenWeek] = useState<string | null>(null);
    const [openTopic, setOpenTopic] = useState<string | null>(null);


    // const currentLessonData = mockLessons.find(lesson => lesson.id === currentLesson);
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
                                                <h2 className="text-sm text-foreground line-clamp-2">{mockCourseDetail.title}</h2>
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
                                            {mockCourseDetail.progress}%
                                        </Badge>
                                    </div>
                                    <Progress value={mockCourseDetail.progress} className="mb-2" />
                                </div>
                            </div>

                            {/* Sidebar Content */}
                            <div className="overflow-y-auto pb-4">
                                {courseMap.map((week: Record<string, any>, index) => (
                                    <div key={index} className="bg-[var(--primary-transparent)] border-b border-border overflow-hidden">
                                        {/* week component */}
                                        <div className="p-3 cursor-pointer hover-active-effect" onClick={() => setOpenWeek(prev => prev === week.key ? null : week.key)}>
                                            <div className="flex items-center justify-between gap-2">
                                                <div className="font-bold text-[var(--primary)] text-lg">Week {week.week_number}</div>
                                                <ChevronDown size={15} className={cn(week.key === openWeek ? 'rotate-180' : 'rotate-0', 'transition-all duration-400')} />
                                            </div>
                                            <div className="line-clamp-1">Error handeling and others.</div>
                                        </div>

                                        <div className={cn(week.key === openWeek ? 'max-h-[100em]' : 'max-h-[0em]', 'transition-all duration-400')}>
                                            {week.topics.map((topic: Record<string, any>, index2: number) => (
                                                <div key={index2} className=" bg-[var(--card)] mb-1 cursor-pointer overflow-hidden">
                                                    {/* topic component */}
                                                    <div key={index2} className="flex justify-between gap-2 p-3 hover-active-effect" onClick={() => setOpenTopic(prev => prev === topic.key ? null : topic.key)}>
                                                        <div className="flex gap-2">
                                                            <span><NotebookText size={18} color="var(--primary)" /></span>
                                                            <div className="line-clamp-2">{topic.topic_title}</div>
                                                        </div>
                                                        <ChevronDown size={15} className={cn(topic.key === openTopic ? 'rotate-180' : 'rotate-0', 'transition-all duration-400')} />
                                                    </div>

                                                    <div className={cn(topic.key === openTopic ? 'max-h-[100em] pb-3' : 'max-h-[0em]', 'transition-all duration-400')}>
                                                        {/* Lecture component  */}
                                                        {topic.lectures.map((lecture: Record<string, any>, index3: number) => (
                                                            <div key={lecture.Key || index3} className="flex items-center gap-2 p-3 hover-active-effect hover:bg-[#5820c01e]">
                                                                <span className="flex items-center justify-center w-6 h-6">
                                                                    <CircleDashed className="w-5 h-5" strokeWidth={2} color="var(--primary)" />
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
                                                        <div className="flex items-center gap-2 p-3 hover-active-effect hover:bg-[#5820c01e]">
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

            <div className="flex-1 py-6 overflow-y-auto">
    {children}
  </div>
        </div >
    )
}
