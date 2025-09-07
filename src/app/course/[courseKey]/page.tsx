"use client"

import { useState } from "react";
import {Button} from "../../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { Progress } from "../../../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs";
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
  Share2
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
  const { navigateTo } = useRouter();
  const [activeTab, setActiveTab] = useState("overview");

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
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="max-w-7xl mx-auto px-6 py-8">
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
          {/* <div className="h-8 w-px bg-border border-1.2"></div> */}
          <h1 className="text-5xl bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Course Overview
          </h1>
        </div>

        {/* Course Header Card */}
        <Card className="mb-8 border-primary/20 overflow-hidden">
          <div className="relative">
            <div className="aspect-[3/1] bg-gradient-to-r from-primary/10 via-purple-500/5 to-primary/10"></div>
            <div 
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-all duration-500 hover:from-black/70 hover:via-black/30 group-hover:scale-105"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1642381366306-1a3fd3b7b404?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGVkdWNhdGlvbiUyMHRlY2hub2xvZ3klMjBncmFkaWVudHxlbnwxfHx8fDE3NTcyNjQ3MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent hover:from-black/70 hover:via-black/30 transition-all duration-500"></div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <div className="flex-1">
                  <h2 className="text-5xl mb-3 font-semibold">{courseData.title}</h2>
                  <p className="text-white/90 mb-4 max-w-6xl">{courseData.description}</p>
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{courseData.instructor}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{courseData.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{courseData.rating}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{courseData.enrolledStudents.toLocaleString()} students</span>
                    </div>
                  </div>
                </div>
                {/* <div className="flex gap-3">
                  <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div> */}
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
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
                  <p className="text-sm text-muted-foreground mb-1">Lectures Completed</p>
                  <p className="text-2xl text-blue-600">{courseData.completedLectures}/{courseData.totalLectures}</p>
                </div>
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                  <Video className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-3 text-xs text-muted-foreground">
                {Math.round((courseData.completedLectures / courseData.totalLectures) * 100)}% completed
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-gradient-to-br from-green-500/5 to-blue-500/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Quiz Success Rate</p>
                  <p className="text-2xl text-green-600">{Math.round((courseData.passedQuizzes / courseData.attemptedQuizzes) * 100)}%</p>
                </div>
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="mt-3 text-xs text-muted-foreground">
                {courseData.passedQuizzes}/{courseData.attemptedQuizzes} passed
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

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="flex justify-center">
            <TabsList className="grid w-full max-w-2xl grid-cols-4 bg-muted/50 border border-primary/20">
              <TabsTrigger value="overview" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="progress" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <TrendingUp className="w-4 h-4 mr-2" />
                Progress
              </TabsTrigger>
              <TabsTrigger value="topics" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <Brain className="w-4 h-4 mr-2" />
                Topics
              </TabsTrigger>
              <TabsTrigger value="performance" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <Target className="w-4 h-4 mr-2" />
                Performance
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Analytics Tab */}
          <TabsContent value="overview" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Lecture Completion Pie Chart */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-primary" />
                    Lecture Completion
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPieChart>
                        <Pie
                          data={completionData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {completionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </RechartsPieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Quiz Performance */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-primary" />
                    Quiz Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPieChart>
                        <Pie
                          data={quizData}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          dataKey="value"
                        >
                          {quizData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </RechartsPieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>


          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-8">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Daily Learning Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={timeSpentData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(184, 84, 255, 0.1)" />
                      <XAxis dataKey="day" stroke="#6b2c91" />
                      <YAxis stroke="#6b2c91" />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px"
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="hours" 
                        stroke="#b854ff" 
                        fill="url(#colorGradient)" 
                        strokeWidth={3}
                      />
                      <defs>
                        <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#b854ff" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#b854ff" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Achievement Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-primary/20 bg-gradient-to-br from-green-500/5 to-primary/5">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="mb-2">Certificate Ready</h3>
                  <p className="text-sm text-muted-foreground">Complete 5 more lectures to unlock your certificate</p>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-purple-500/5">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="mb-2">Learning Streak</h3>
                  <p className="text-sm text-muted-foreground">7 days consecutive learning streak</p>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-gradient-to-br from-amber-500/5 to-primary/5">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trophy className="w-8 h-8 text-amber-600" />
                  </div>
                  <h3 className="mb-2">Top Performer</h3>
                  <p className="text-sm text-muted-foreground">Above average completion rate</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Topics Tab */}
          <TabsContent value="topics" className="space-y-8">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-primary" />
                  Topic Difficulty & Progress
                </CardTitle>
                <p className="text-sm text-muted-foreground">Track your progress across different topics and their difficulty levels</p>
              </CardHeader>
              <CardContent className="space-y-6">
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
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Completion Rate</span>
                      <span className="text-primary">{courseData.completionPercentage}%</span>
                    </div>
                    <Progress value={courseData.completionPercentage} />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Quiz Success Rate</span>
                      <span className="text-green-600">{Math.round((courseData.passedQuizzes / courseData.attemptedQuizzes) * 100)}%</span>
                    </div>
                    <Progress value={Math.round((courseData.passedQuizzes / courseData.attemptedQuizzes) * 100)} className="[&>div]:bg-green-500" />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Average Study Time/Day</span>
                      <span className="text-blue-600">3.2 hrs</span>
                    </div>
                    <Progress value={65} className="[&>div]:bg-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Learning Goals
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg bg-green-500/5 border border-green-500/20">
                    <div className="flex items-center gap-3 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-green-700 dark:text-green-300">Weekly Goal Achieved</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Completed 15+ lectures this week</p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-amber-500/5 border border-amber-500/20">
                    <div className="flex items-center gap-3 mb-2">
                      <Clock className="w-5 h-5 text-amber-600" />
                      <span className="text-amber-700 dark:text-amber-300">Monthly Goal In Progress</span>
                    </div>
                    <p className="text-sm text-muted-foreground">75% towards completing the entire course</p>
                    <Progress value={75} className="mt-2 [&>div]:bg-amber-500" />
                  </div>
                  
                  <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                    <div className="flex items-center gap-3 mb-2">
                      <Trophy className="w-5 h-5 text-primary" />
                      <span className="text-primary">Certificate Goal</span>
                    </div>
                    <p className="text-sm text-muted-foreground">5 lectures away from certificate eligibility</p>
                    <Progress value={92} className="mt-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 mt-12">
          <Button 
            size="lg" 
            onClick={() => navigateTo("course-detail")}
            className="bg-primary hover:bg-primary/90 px-8"
          >
            <Play className="w-5 h-5 mr-2" />
            Continue Learning
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-primary/30 hover:bg-primary/5 px-8"
          >
            <FileText className="w-5 h-5 mr-2" />
            View Certificate
          </Button>
        </div>
      </div>
    </div>
  );
}