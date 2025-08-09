"use client"

import { useState } from "react";
import { Button} from "../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Progress } from "../../components/ui/progress";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { ScrollArea } from "../../components/ui/scroll-area";
import { Input } from "../../components/ui/input";
import { ImageWithFallback } from "../../components/ui/ImageWithFallback";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Download,
  FileText,
  Video,
  CheckCircle,
  Circle,
  Clock,
  Users,
  Star,
  BookOpen,
  MessageCircle,
  Share,
  ChevronLeft,
  ChevronRight,
  Menu,
  Mic,
  Volume2,
  Settings,
  Subtitles,
  RotateCcw,
  RotateCw,
  Send
} from "lucide-react";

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

const mockResources = [
  {
    id: 1,
    title: "React Official Documentation",
    type: "link",
    url: "#"
  },
  {
    id: 2,
    title: "Course Slides - Components",
    type: "pdf",
    size: "2.4 MB"
  },
  {
    id: 3,
    title: "Source Code - Chapter 1-3",
    type: "zip",
    size: "856 KB"
  },
  {
    id: 4,
    title: "Cheat Sheet - React Hooks",
    type: "pdf",
    size: "1.2 MB"
  }
];

const mockDiscussions = [
  {
    id: 1,
    user: "Alex Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    question: "Can someone explain the difference between props and state?",
    time: "2 hours ago",
    replies: 3
  },
  {
    id: 2,
    user: "Maria Garcia",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b2e5?w=100&h=100&fit=crop&crop=face",
    question: "I'm getting an error when trying to use useState. Any help?",
    time: "5 hours ago",
    replies: 1
  }
];

const mockTranscript = [
  {
    id: 1,
    timestamp: "00:00",
    text: "Welcome to this lesson on React components and props."
  },
  {
    id: 2,
    timestamp: "00:15",
    text: "In this section, we'll explore how to create reusable components."
  },
  {
    id: 3,
    timestamp: "00:30",
    text: "Props allow us to pass data from parent to child components."
  }
];

export default function CourseDetailPage(props: { title: string }) {
  const { navigateTo } = useRouter();
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [currentLesson, setCurrentLesson] = useState(4);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showVideoControls, setShowVideoControls] = useState(false);
  const [doubtText, setDoubtText] = useState("");
  const [currentTime, setCurrentTime] = useState("8:32");

  const currentLessonData = mockLessons.find(lesson => lesson.id === currentLesson);

  const handleSubmitDoubt = () => {
    if (doubtText.trim()) {
      // Handle doubt submission
      setDoubtText("");
    }
  };
  const router=useRouter();

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Sidebar */}
      <div className={`flex-shrink-0 bg-card border-r border-border transition-all duration-300 ${
        sidebarCollapsed ? 'w-16' : 'w-80'
      }`}>
        {/* Sidebar Header */}
        <div className=" p-2 border-b border-border ">
          <div className="flex items-center justify-between">
            {!sidebarCollapsed && (
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => router.push('/')}
                  className="h-8"
                >
                  <ArrowLeft className="w-4 h-4" />
                </Button>
                <h2 className="text-sm text-foreground truncate">Course Navigation</h2>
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

        {/* Sidebar Content */}
        <div className="flex flex-col h-[calc(100vh-73px)]">
          {!sidebarCollapsed && (
            <>
              {/* Course Progress */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm text-foreground">Progress</h3>
                  <Badge variant="secondary" className="text-xs">
                    {mockCourseDetail.progress}%
                  </Badge>
                </div>
                <Progress value={mockCourseDetail.progress} className="mb-2" />
                <p className="text-xs text-muted-foreground">
                  {mockCourseDetail.completedLessons} of {mockCourseDetail.totalLessons} lessons completed
                </p>
              </div>

              {/* Course Content */}
              <div className="flex-1 flex flex-col">
                <div className="p-4">
                  <h3 className="text-sm text-foreground mb-3">Course Content</h3>
                </div>
                <ScrollArea className="flex-1 px-4 pb-4">
                  <div className="space-y-2">
                    {mockLessons.map((lesson, index) => (
                      <div key={lesson.id}>
                        <button
                          className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                            lesson.current
                              ? "bg-primary/10 border border-primary/20"
                              : "hover:bg-muted"
                          }`}
                          onClick={() => {
                            if (lesson.type === "exercise") {
                              navigateTo("quiz", { lessonId: lesson.id });
                            } else {
                              setCurrentLesson(lesson.id);
                            }
                          }}
                        >
                          <div className="flex-shrink-0">
                            {lesson.completed ? (
                              <CheckCircle className="w-4 h-4 text-green-500" />
                            ) : lesson.current ? (
                              <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                                <Play className="w-2.5 h-2.5 text-primary-foreground" />
                              </div>
                            ) : (
                              <Circle className="w-4 h-4 text-muted-foreground" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium truncate ${
                              lesson.current ? "text-primary" : "text-foreground"
                            }`}>
                              {lesson.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {lesson.duration}
                            </p>
                          </div>
                          {lesson.type === "exercise" && (
                            <Badge variant="outline" className="text-xs">
                              Exercise
                            </Badge>
                          )}
                        </button>
                        {index < mockLessons.length - 1 && (
  <div className="my-2 h-px bg-gray-300 dark:bg-gray-700"></div>
)}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </>
          )}

          {sidebarCollapsed && (
            <div className="p-2 space-y-2">
              <Button
                variant="none"
                onClick={() => router.push("/")}
                className=""
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div className="text-center py-2">
                <div className="w-8 h-2 bg-primary/20 rounded-full mx-auto mb-1">
                  <div 
                    className="h-full bg-primary rounded-full" 
                    style={{ width: `${mockCourseDetail.progress}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">
                  {mockCourseDetail.progress}%
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-2xl text-foreground mb-1">{props.title}</h1>
                <p className="text-sm text-muted-foreground">
                  {currentLessonData?.title}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  disabled={currentLesson === 1}
                  onClick={() => setCurrentLesson(Math.max(1, currentLesson - 1))}
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  disabled={currentLesson === mockLessons.length}
                  onClick={() => setCurrentLesson(Math.min(mockLessons.length, currentLesson + 1))}
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6">
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Video Player */}
            <Card>
              <CardContent className="p-0">
                <div 
                  className="relative aspect-video bg-black rounded-lg overflow-hidden group"
                  onMouseEnter={() => setShowVideoControls(true)}
                  onMouseLeave={() => setShowVideoControls(false)}
                >
                  <ImageWithFallback
                    src={mockCourseDetail.thumbnail}
                    alt={currentLessonData?.title || "Course video"}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Video Controls Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
                    showVideoControls ? 'opacity-100' : 'opacity-0'
                  }`}>
                    {/* Play/Pause Center Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex items-center gap-4">
                        <Button
                          variant="ghost"
                          className=" bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white"
                        >
                          <RotateCcw className=" h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          className="h-16 w-16 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white"
                          onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                        >
                          {isVideoPlaying ? (
                            <Pause className="w-6 h-6" />
                          ) : (
                            <Play className="w-6 h-6" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          className=" bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white"
                        >
                          <RotateCw className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Bottom Controls */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="flex items-center justify-between">
                        {/* Timer */}
                        <div className="text-white text-sm">
                          {currentTime} / {currentLessonData?.duration}
                        </div>

                        {/* Right Controls */}
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            className=" bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white"
                          >
                            <Subtitles className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white"
                          >
                            <Volume2 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white"
                          >
                            <Settings className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Course Info Tabs */}
            <Tabs defaultValue="discussions" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="discussions">Discussions</TabsTrigger>
                <TabsTrigger value="transcript">Transcript</TabsTrigger>
                <TabsTrigger value="resources">Resources</TabsTrigger>
              </TabsList>

              <TabsContent value="discussions" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Ask a Question</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <Input
                          placeholder="Ask a doubt or question about this lesson..."
                          value={doubtText}
                          onChange={(e) => setDoubtText(e.target.value)}
                          className="pr-20"
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          className=""
                        >
                          <Mic className="w-4 h-4" />
                        </Button>
                        <Button
                          onClick={handleSubmitDoubt}
                          disabled={!doubtText.trim()}
                          className="bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                          <Send className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Discussion List */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Discussions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockDiscussions.map((discussion) => (
                        <div key={discussion.id} className="flex gap-4 p-4 border rounded-lg">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={discussion.avatar} />
                            <AvatarFallback>{discussion.user[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="font-medium text-foreground">{discussion.user}</span>
                              <span className="text-sm text-muted-foreground">{discussion.time}</span>
                            </div>
                            <p className="text-foreground mb-2">{discussion.question}</p>
                            <Button variant="ghost" className="text-primary">
                              <MessageCircle className="w-4 h-4 mr-1" />
                              {discussion.replies} replies
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="transcript" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Lesson Transcript</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-96">
                      <div className="space-y-3">
                        {mockTranscript.map((item) => (
                          <div key={item.id} className="flex gap-4 p-3 hover:bg-muted rounded-lg cursor-pointer">
                            <div className="flex-shrink-0 text-sm text-muted-foreground font-mono">
                              {item.timestamp}
                            </div>
                            <p className="text-foreground">{item.text}</p>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="resources" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Course Resources</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockResources.map((resource) => (
                        <div key={resource.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
                              {resource.type === "pdf" && <FileText className="w-5 h-5 text-primary" />}
                              {resource.type === "zip" && <Download className="w-5 h-5 text-primary" />}
                              {resource.type === "link" && <BookOpen className="w-5 h-5 text-primary" />}
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{resource.title}</p>
                              {resource.size && (
                                <p className="text-sm text-muted-foreground">{resource.size}</p>
                              )}
                            </div>
                          </div>
                          <Button variant="outline">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}