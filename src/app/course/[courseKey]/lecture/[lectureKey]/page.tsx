"use client";

import { useState } from "react";
import { Button } from "../../../../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../../components/ui/card";
import { Avatar } from "../../../../../components/ui/avatar";
import { Input } from "../../../../../components/ui/input";
import { ImageWithFallback } from "../../../../../components/ui/ImageWithFallback";
import {
  Play,
  Pause,
  Download,
  FileText,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Mic,
  Volume2,
  Settings,
  Subtitles,
  RotateCcw,
  RotateCw,
  Send,
  BotMessageSquare
} from "lucide-react";
import Toggle from "@/components/ui/toggle";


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

const mockCourseDetail = {
  title: "React for Beginners",
  description: "Learn the fundamentals of React, including components, state, and props.",
  thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
  totalLessons: 12,
  completedLessons: 4,
  duration: "3h 45m"
};

function lecturePage({ params }: { params: { title: string } }) {
  const { title } = params;
  const decodedTitle = decodeURIComponent(title);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [showVideoControls, setShowVideoControls] = useState(false);
  const [doubtText, setDoubtText] = useState("");
  const [currentTime, setCurrentTime] = useState("8:32"); ``
  const [currentLesson, setCurrentLesson] = useState(4);

  const lectureNavOptions = [
    {
      key: "discussions",
      value: "Discussions"
    },
    {
      key: "transcript",
      value: "Transcript"
    },
    {
      key: "resources",
      value: "Resources"
    }
  ];
  const [activeLectureNav, setActiveLectureNav] = useState(lectureNavOptions[0].key);
  return (
    <div className="w-full">
      <div>
        {/* Header */}
        < div className="p-6 border-b border-border" >
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-2xl text-foreground mb-1">{mockCourseDetail.title}</h1>
                <p className="text-sm text-muted-foreground">
                  {mockCourseDetail.description}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline">
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous
                </Button>
                <Button variant="outline">
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div >

        {/* Content Area */}
        < div className="flex-1 p-6" >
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
                    alt={"Course video"}
                    className="w-full h-full object-cover"
                  />

                  {/* Video Controls Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${showVideoControls ? 'opacity-100' : 'opacity-0'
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
                          {currentTime} / {mockCourseDetail?.duration}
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
            <div className="w-full">
              <Toggle tabList={lectureNavOptions} activeTab={activeLectureNav} onToggle={e => setActiveLectureNav(e)} className="mb-4" />

              {activeLectureNav === 'discussions' &&
                <div className="space-y-4">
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
                            onChange={(e) => setDoubtText(e)}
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
                            // onClick={handleSubmitDoubt}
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
                        <div className="p-4 border rounded-lg">
                          <div className="flex gap-3 mb-4">
                            <div><Avatar className="w-[25px] h-[25px]" /></div>
                            <div>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis, quae?</div>
                          </div>
                          <div className="flex gap-3">
                            <div><BotMessageSquare className="w-[25px] h-[25px]" /></div>
                            <div className="bg-[var(--primary-transparent)] p-3 rounded-md">
                              Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat est, obcaecati quibusdam ea impedit deserunt libero quidem autem porro nulla unde, omnis necessitatibus quos aliquam aliquid in harum. Officiis est ad itaque optio quo laudantium adipisci temporibus quaerat, cumque exercitationem repellendus, fugiat laborum nam inventore deserunt aliquam maxime molestiae sint!
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              }

              {activeLectureNav === 'transcript' &&
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>
                        Lecture Transcript
                        <span className="text-xs px-3 py-1 border-1 border-border text-[var(--primary)] rounded-xl ml-3">EN-IN</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error voluptatibus facere obcaecati quia rerum, debitis dolor laudantium est quas temporibus, minus doloremque voluptatum repudiandae, maiores voluptate aliquam odio! Eaque, fugit!
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore minus dolorum reiciendis deleniti in repudiandae aliquam necessitatibus, reprehenderit pariatur aspernatur laudantium alias deserunt dolor quis fuga cum eius blanditiis veniam facilis molestias nulla, adipisci minima! Voluptatem iure doloremque at dolorum eaque, quidem eveniet deserunt, explicabo corporis aperiam asperiores. Fugiat, ab?
                      </div>
                    </CardContent>
                  </Card>
                </div>}

              {activeLectureNav === 'resources' &&
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Lecture Resources</CardTitle>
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
                </div>}
            </div>
          </div>
        </div >
      </div >
    </div>
  )
}

export default lecturePage