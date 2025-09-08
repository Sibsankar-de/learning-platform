"use client";


import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { Progress } from "../../../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import { Separator } from "../../../components/ui/separator";
import { ScrollArea } from "../../../components/ui/scroll-area";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Play,
  CheckCircle,
  Clock,
  Target,
  Trophy,
  BarChart3,
  PieChart,
  TrendingUp,
  Star,
  Calendar,
  Users,
  Award,
  Zap,
  Brain,
  AlertCircle,
  FileText,
  Video,
  HelpCircle,
  Download,
  Share2,
  ChevronLeft,
  ChevronRight,
  Circle
} from "lucide-react";
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
  RadialBarChart,
  RadialBar,
  Area,
  AreaChart
} from "recharts";

export default function CourseOverviewPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Mock course data
  const courseData = {
    title: "Complete React Developer Course",
    description: "Master React from the ground up with hands-on projects, hooks, context, Redux, and modern development practices. Build real-world applications and become job-ready.",
    instructor: "Sarah Wilson",
    duration: "40 hours",
    enrolledStudents: 12547,
    rating: 4.8,
    totalLectures: 145,
    completedLectures: 98,
    totalQuizzes: 23,
    attemptedQuizzes: 18,
    passedQuizzes: 16,
    completionPercentage: 73,
    timeSpent: "28.5 hours",
    certificateEligible: true,
    lastAccessed: "2 hours ago",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop"
  };

  // Chart data
  const completionData = [
    { name: "Completed", value: courseData.completedLectures, fill: "#b854ff" },
    { name: "Remaining", value: courseData.totalLectures - courseData.completedLectures, fill: "#e5bfff" }
  ];

  const quizData = [
    { name: "Passed", value: courseData.passedQuizzes, fill: "#22c55e" },
    { name: "Failed", value: courseData.attemptedQuizzes - courseData.passedQuizzes, fill: "#ef4444" },
    { name: "Not Attempted", value: courseData.totalQuizzes - courseData.attemptedQuizzes, fill: "#e5bfff" }
  ];

  const progressData = [
    { week: "Week 1", completed: 12, total: 15 },
    { week: "Week 2", completed: 14, total: 18 },
    { week: "Week 3", completed: 16, total: 20 },
    { week: "Week 4", completed: 13, total: 17 },
    { week: "Week 5", completed: 18, total: 22 },
    { week: "Week 6", completed: 15, total: 19 },
    { week: "Week 7", completed: 10, total: 15 }
  ];

  const topicDifficulty = [
    { topic: "JSX Basics", difficulty: 20, status: "completed" },
    { topic: "Components", difficulty: 35, status: "completed" },
    { topic: "State & Props", difficulty: 45, status: "completed" },
    { topic: "Hooks", difficulty: 60, status: "in-progress" },
    { topic: "Context API", difficulty: 75, status: "pending" },
    { topic: "Redux", difficulty: 85, status: "pending" },
    { topic: "Testing", difficulty: 90, status: "pending" }
  ];

  const timeSpentData = [
    { day: "Mon", hours: 2.5 },
    { day: "Tue", hours: 3.2 },
    { day: "Wed", hours: 1.8 },
    { day: "Thu", hours: 4.1 },
    { day: "Fri", hours: 3.7 },
    { day: "Sat", hours: 5.2 },
    { day: "Sun", hours: 2.9 }
  ];

  // Mock lessons data for sidebar
  const mockLessons = [
    {
      id: 1,
      title: "Introduction to React",
      duration: "12:30",
      completed: true,
      type: "video"
    },
    {
      id: 2,
      title: "Setting up Development Environment",
      duration: "18:45",
      completed: true,
      type: "video"
    },
    {
      id: 3,
      title: "Understanding JSX",
      duration: "15:20",
      completed: true,
      type: "video"
    },
    {
      id: 4,
      title: "Components and Props",
      duration: "22:15",
      completed: false,
      type: "video",
      current: true
    },
    {
      id: 5,
      title: "State and Event Handling",
      duration: "19:30",
      completed: false,
      type: "video"
    },
    {
      id: 6,
      title: "Practice Exercise: Todo App",
      duration: "30:00",
      completed: false,
      type: "exercise"
    }
  ];

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 30) return "#22c55e";
    if (difficulty <= 60) return "#f59e0b";
    return "#ef4444";
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "in-progress": return <Clock className="w-4 h-4 text-amber-500" />;
      default: return <AlertCircle className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-8 h-full overflow-y-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          {/* <Button
            variant="ghost"
            size="sm"
            onClick={() => navigateTo("course-detail")}
            className="hover:bg-primary/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Course
          </Button> */}
          {/* <div className="h-6 w-px bg-border"></div> */}
          <h1 className="text-3xl font-semibold bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Course Overview
          </h1>
        </div>

        {/* Course Header Card */}
        <Card className="mb-10 border-primary/40">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="flex-1">
                <h2 className="text-4xl mb-4 font-semibold text-primary">{courseData.title}</h2>
                <p className="text-muted-foreground mb-6 max-w-6xl leading-relaxed">{courseData.description}</p>
                <div className="flex flex-wrap items-center gap-6">
                
                </div>
                
                {/* <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{courseData.instructor}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{courseData.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{courseData.rating}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{courseData.enrolledStudents.toLocaleString()} students</span>
                  </div>
                </div> */}
              </div>
              <div className="flex gap-3 flex-col justify-center align-middle">
                 <Button 
                 variant="ghost"
            onClick={() => router.push("/")}
            className="border-primary/30 hover:bg-primary/90 p-9 mt-1 flex justify-center align-center transition-all duration-300"
          >
            <Play className="w-10 h-10 mr-2 hover:scale-150 transition-all duration-300" />
            {/* <p className='text-2xl hover:'>Start Learning</p> */}
          </Button>
          {/* <Button 
            variant="outline" 
            className="border-primary/30 hover:bg-primary/5 px-8 hover:scale-105 transition-all duration-300"
          >
            <FileText className="w-5 h-5 mr-2" />
            View Certificate
          </Button> */}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Course Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-purple-500/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Overall Progress</p>
                  <p className="text-2xl text-primary">{courseData.completionPercentage}%</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
              </div>
              <Progress value={courseData.completionPercentage} className="mt-3" />
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-gradient-to-br from-blue-500/5 to-primary/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Lectures</p>
                  <p className="text-2xl text-blue-600">{courseData.totalLectures}</p>
                </div>
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                  <Video className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-3 text-xs text-muted-foreground">
                {courseData.completedLectures} completed
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-gradient-to-br from-green-500/5 to-blue-500/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Quizzes</p>
                  <p className="text-2xl text-green-600">{courseData.attemptedQuizzes}</p>
                </div>
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                  <HelpCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="mt-3 text-xs text-muted-foreground">
                {courseData.passedQuizzes} passed
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-gradient-to-br from-amber-500/5 to-primary/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Time Invested</p>
                  <p className="text-2xl text-amber-600">{courseData.timeSpent}</p>
                </div>
                <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-amber-600" />
                </div>
              </div>
              <div className="mt-3 text-xs text-muted-foreground">
                Last accessed {courseData.lastAccessed}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Course Topics */}
        <Card className="mb-8 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" />
              Course Topics
            </CardTitle>
            <p className="text-sm text-muted-foreground">Main topics covered in this course</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {topicDifficulty.map((topic, index) => (
              <div key={index} className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="flex-shrink-0">
                  {getStatusIcon(topic.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="truncate">{topic.topic}</h4>
                    <Badge 
                      variant="outline" 
                      className="ml-2"
                      style={{
                        borderColor: getDifficultyColor(topic.difficulty),
                        color: getDifficultyColor(topic.difficulty)
                      }}
                    >
                      Difficulty: {topic.difficulty}%
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <Progress 
                        value={topic.status === "completed" ? 100 : topic.status === "in-progress" ? 60 : 0} 
                        className="h-2"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground capitalize">
                      {topic.status.replace("-", " ")}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        {/* <div className="flex justify-center gap-4 mt-12">
          <Button 
            onClick={() => router.push("/")}
            className="bg-primary hover:bg-primary/90 px-8 hover:scale-105 transition-all duration-300"
          >
            <Play className="w-5 h-5 mr-2" />
            Continue Learning
          </Button>
          <Button 
            variant="outline" 
            className="border-primary/30 hover:bg-primary/5 px-8 hover:scale-105 transition-all duration-300"
          >
            <FileText className="w-5 h-5 mr-2" />
            View Certificate
          </Button>
        </div> */}
        </div>
      </div>
    </div>
  );
}