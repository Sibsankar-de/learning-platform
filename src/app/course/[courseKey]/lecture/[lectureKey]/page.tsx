"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { Button } from "../../../../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../../components/ui/card";
import { Avatar } from "../../../../../components/ui/avatar";
import { Input } from "../../../../../components/ui/input";
import {
  Download,
  FileText,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Mic,
  Send,
  BotMessageSquare
} from "lucide-react";
import Toggle from "@/components/ui/toggle";
import { Player } from "@/components/Player";
import { cn } from "@/components/ui/utils";
import axios from "axios";
import { useParams, useSearchParams } from "next/navigation";
import CourseContext from "@/contexts/courseContext";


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

function LecturePage() {
  const params = useParams();
  const lectureKey = params.lectureKey;

  const [doubtText, setDoubtText] = useState("");

  // contexts
  const { courseData, currentContent, handleCourseNavigation, navigationDirections } = useContext(CourseContext)!;

  // handle player width
  const [playerWidth, setPlayerWidth] = useState(0);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleWidth = () => {
      let threshold = 0.7;
      let width = 0;

      const screenWidth = window.innerWidth;
      if (screenWidth < 1100 && screenWidth > 1024) {
        width = 820;
        setPlayerWidth(width);
        return;
      }

      // arrange the threshold
      if (screenWidth <= 1300 && screenWidth > 1024) threshold = 0.75;
      else if (screenWidth <= 1024) threshold = 0.95;

      if (playerContainerRef.current) {
        width = Math.ceil(playerContainerRef.current.clientWidth * threshold);
        setPlayerWidth(width);
      }
    };

    // Observe changes to the player-container size
    let resizeObserver: ResizeObserver | undefined;
    if (playerContainerRef.current) {
      resizeObserver = new ResizeObserver(handleWidth);
      resizeObserver.observe(playerContainerRef.current);
      handleWidth(); // Set initial width
    }

    return () => {
      if (resizeObserver && playerContainerRef.current) {
        resizeObserver.unobserve(playerContainerRef.current);
      }
    };
  }, []);


  // handle navoptions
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

  // fetch lecture content
  const [visualFrames, setVisualFrames] = useState<Record<string, any>[]>([]);
  const [audioFrames, setAudioFrames] = useState<Record<string, any>[]>([]);

  // check if content already generated or not
  const [isLectureGenerated, setIsLectureGenerated] = useState(false);
  const [isCreateRequestCreated, setIsCreateRequestCreated] = useState(false);

  useEffect(() => {
    const fetchNewFrames = async () => {
      if (!currentContent || !courseData || (currentContent.key !== lectureKey) || isCreateRequestCreated) return;
      try {
        const payLoad = {
          lectureKey,
          courseId: courseData?._id,
          lectureDetails: {
            lecture_title: currentContent.title,
            topic_title: currentContent.currentTopic,
            lecture_description: currentContent.description,
            timeLimit: currentContent.time_estimate,
            completionDate: currentContent.deadLine
          }
        }
        setIsCreateRequestCreated(true);
        
        const res = await fetch('/api/content/lecture/create', {
          method: 'post',
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payLoad)
        });

        // handle if not response
        if (!res.ok && res.status === 405) {
          setIsLectureGenerated(true);
          setIsCreateRequestCreated(false);
        }

        if (!res.body) return;
        const reader = res.body.getReader();
        const decoder = new TextDecoder();

        let buffer = "";
        // read the data
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const decodedValue = decoder.decode(value, { stream: true });
          if (!decodedValue) break;

          const parts = decodedValue.split('//__chunk_end__//');
          const frame = JSON.parse(parts[0]);

          if (frame) {
            setVisualFrames(frame.displayedFrames);
            setAudioFrames(frame.audioFrames);
          }
        }

      } catch (error) {
        console.log(error);
        setIsCreateRequestCreated(false);

        // Handle fetch errors
        if (error instanceof Response) {
          const status = error.status;
          if (status === 405) {
            setIsLectureGenerated(true);
          }
        }

      }
    }

    fetchNewFrames();
  }, [currentContent, lectureKey, isCreateRequestCreated]);

  useEffect(() => {
    setIsCreateRequestCreated(false);
  }, [currentContent]);

  // fetch the lecture if already generated
  useEffect(() => {
    if (!isLectureGenerated || !lectureKey) return;
    const fetchLecture = async () => {
      try {
        await axios.get(`/api/content/lecture/fetch-lecture?lectureKey=${lectureKey}`)
          .then(res => {
            const data = res.data.data;
            setVisualFrames(data.contentArray);
            setAudioFrames(data.audioArray);
          })
      } catch (error) {

      }
    };
    fetchLecture();
  }, [isLectureGenerated, lectureKey]);

  return (
    <div className="w-full">
      <div>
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

        {/* Content Area */}
        < div className="flex-1 py-6" ref={playerContainerRef} id="player-container">
          {playerWidth !== 0 &&
            <div className={cn("mx-auto space-y-6")} style={{ maxWidth: `${playerWidth}px` }}>

              {/* Player ratio 16:9 */}
              <Player
                width={playerWidth}
                height={Math.ceil(playerWidth * (5 / 9))}
                frames={{ visualFrames, audioFrames }}
              />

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
                        <div className="text-center">No transcript found!</div>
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
                        {/* <div className="space-y-3">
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
                        </div> */}
                        <div className="text-center">No resources found!</div>
                      </CardContent>
                    </Card>
                  </div>}
              </div>
            </div>
          }
        </div >
      </div >
    </div>
  )
}

export default LecturePage;