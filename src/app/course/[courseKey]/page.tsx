"use client";


import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent } from "../../../components/ui/card";
import { Progress } from "../../../components/ui/progress";
import { useRouter } from "next/navigation";
import { Clock, TrendingUp, Video, HelpCircle, FileText, Play, StepForward } from "lucide-react";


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

export default function CourseOverviewPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);


  return (
    <div className="min-h-screen flex">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-8 h-full overflow-y-auto">

          {/* Course Header Card */}
          <Card className="mb-10 border-primary/40">
            <CardContent className="p-8 max-sm:p-3">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                <div className="flex-1">
                  <h2 className="text-4xl mb-4 font-semibold text-primary">{courseData.title}</h2>
                  <p className="text-muted-foreground max-w-6xl leading-relaxed">{courseData.description}</p>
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

          <div className="flex items-center justify-center w-full my-10">
            <div className="flex items-center text-[var(--primary)]  cursor-pointer hover:brightness-80 transition-all duration-200 max-md:text-sm border-border border-1 p-3 rounded-md w-fit">
              <Clock size={16} className="mr-2" />
              <span>Next</span>
              <StepForward size={13} className="mr-2 ml-1" fill="var(--primary)" />
              <span>Next topic title</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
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
          </div>
        </div>
      </div>
    </div>
  );
}