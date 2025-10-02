"use client";
import React, { useState, useRef, useEffect, useContext } from "react";
import { Sparkles, ArrowUpFromDot, Hash, Plus, ChevronDown, BookOpenText, GraduationCap, NotebookText, CircleX, Book, NotebookPen, Clock } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { ScrollArea } from "../../components/ui/scroll-area";
import { Avatar } from "@/components/ui/avatar";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Tooltip } from "react-tooltip";
import { cn } from "@/components/ui/utils";
import { Badge } from "@/components/ui/badge";
import axios from "axios";
import AuthContext from "@/contexts/authcontext";
import { Loader } from "@/components/ui/loader";
import AssistantRoomContext from "@/contexts/assistantRoomContext";
import { DropDown } from "@/components/ui/dropDown";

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

export default function AssistantPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab');
  const mode = searchParams.get('mode');
  const roomIdParam = searchParams.get('room');

  // fetch user
  const { user } = useContext(AuthContext)!;
  // get parent data
  const { roomFetchState, setRoomFetchState, setCurrentRoom } = useContext(AssistantRoomContext)!;

  // tab type
  const [tab, setTab] = useState('');
  const [createMode, setCreateMode] = useState('');
  const [roomId, setRoomId] = useState('');

  useEffect(() => {
    if (!tabParam)
      setTab('assistant');
    else if (tabParam === 'create' && !mode) {
      setTab(tabParam);
      setCreateMode('course');
    }
    else {
      setTab(tabParam);
      if (mode)
        setCreateMode(mode);
      else {
        setCreateMode('')
      }
    }

    if (roomIdParam !== null) setRoomId(roomIdParam)
  }, [tabParam, roomIdParam, mode]);

  // add params to url without re-renders
  const addParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);

    // Update URL without rerender
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // handle create dropdown
  const [isCreateDropdownOpen, setIsCreateDropDownOpen] = useState(false);
  const handleCreateNav = (opt: string) => {
    setCreateMode(opt);
    router.push(`/assistant?tab=create&mode=${opt}`);
    setIsCreateDropDownOpen(false);
  }


  // handle messages and room
  const [messages, setMessages] = useState<Record<string, any>[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const maxHeight = 150; // px, adjust as needed
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      const newHeight = Math.min(textareaRef.current.scrollHeight, maxHeight);
      textareaRef.current.style.height = `${newHeight}px`;
      textareaRef.current.style.overflowY = textareaRef.current.scrollHeight > maxHeight ? "auto" : "hidden";
    }
  }, [inputValue]);

  const [isMessagesLoading, setIsMessagesLoading] = useState(false);
  // refresh the messages list
  useEffect(() => {
    setMessages([]);
    if (!roomIdParam)
      setRoomId('');
  }, [tab, roomIdParam]);

  // fetch messages when roomid changes
  useEffect(() => {
    const fetchMessages = async () => {
      setIsMessagesLoading(true);
      try {
        await axios.get(`/api/assistant/get-room-chats?roomId=${roomId}`)
          .then((res) => {
            const list = res.data.data;
            if (list)
              setMessages(list);
          })
      } catch (error) {

      };
      setIsMessagesLoading(false);
    };

    if (roomId) {
      fetchMessages();
    };
  }, [roomId, tab]);

  // handle course create message
  const handleCourseCreateResponse = async (prompt: string) => {
    try {
      await axios.post('/api/course/create-map', { userPrompt: prompt, roomId })
        .then((res) => {
          const courseMessage = res.data.data;
          setMessages([...messages, courseMessage]);
          if (!roomId) {
            addParam('room', courseMessage.roomId);
          }
          // change fetchstate
          setRoomFetchState(!roomFetchState);
        });
    } catch (error) {
      const errorMessage = {
        message: "Something went wrong during course map creation. Please retry again.",
        isErrorMessage: true
      }
      setMessages([...messages, errorMessage]);
    }
  };

  // handle test series create message
  const handleTestSeriesCreateResponse = async (prompt: string) => {
    try {
      await axios.post('/api/test-series/create-map', { userPrompt: prompt, roomId })
        .then((res) => {
          const testMessage = res.data.data;
          setMessages([...messages, testMessage]);
          if (!roomId) {
            addParam('room', testMessage.roomId);
          }
          // change fetchstate
          setRoomFetchState(!roomFetchState);
        });
    } catch (error) {
      const errorMessage = {
        message: "Something went wrong during test series creation. Please retry again.",
        isErrorMessage: true
      }
      setMessages([...messages, errorMessage]);
    }
  };

  // handle send messeges
  const handleSendMessage = async () => {
    const prompt = inputValue.trim();
    if (!prompt) return;

    // add user messages into messages list
    const userMessage = {
      content: {
        message: prompt
      },
      isAIResponse: false
    };
    setMessages([...messages, userMessage]);

    setIsTyping(true);
    setInputValue("");
    // handle functions based on tab
    if (tab === 'create') {
      if (createMode === 'course')
        await handleCourseCreateResponse(prompt);
      else if (createMode === 'test')
        await handleTestSeriesCreateResponse(prompt);
    };

    setIsTyping(false);

    // focus to input
    textareaRef.current?.focus();

  };

  // handle keypress for large devices
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (window.innerWidth > 768 && e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // handle scrolling
  useEffect(() => {
    if (messages.length === 0) return;
    const scrollArea = scrollAreaRef.current;
    if (scrollArea) {
      scrollArea.scrollIntoView({ behavior: "smooth" });
      scrollArea.scrollTop = scrollArea.scrollHeight;
    }
  }, [messages]);

  // handle continue to course
  const [isContinue, setIsContinue] = useState(false);
  const handleContinueToCourse = async (messageId: string) => {
    if (!roomId || !messageId) return;
    console.log(messageId);

    try {
      setIsContinue(true);
      const payLoads = {
        roomId,
        messageId
      };

      await axios.post('/api/course/create', payLoads)
        .then((res) => {
          const courseKey = res.data.data.courseKey;
          router.push(`/course/${courseKey}`)
        });
    } catch (error) {

    }
    setIsContinue(false);
  };

  useEffect(() => {
    console.log(isCreateDropdownOpen);

  }, [isCreateDropdownOpen]);
  return (
    <React.Fragment>
      {/* Chat Content */}
      <div className="flex-1 flex flex-col">
        <ScrollArea className="flex-1 px-3 sm:px-4 py-4 sm:py-6">
          <div ref={scrollAreaRef} className={cn("max-w-4xl mx-auto space-y-6 sm:mt-12 mt-30", (messages.length > 0 || (roomId && isMessagesLoading)) && "min-h-screen")}>
            {/* Assistant Welcome */}
            {(messages?.length === 0 && !isMessagesLoading) && (
              <div className="flex justify-center sm:justify-start mt-6 sm:mt-12 px-3 sm:px-6">
                <div className="flex gap-3 w-full max-w-[95%] sm:max-w-[80%]">
                  <div className="w-full rounded-2xl px-3 sm:px-6 py-4 flex flex-col justify-center mt-[8vh] sm:mt-[12vh] lg:mt-[14vh]">
                    <p className="whitespace-pre-wrap text-[2.9rem] sm:text-5xl lg:text-6xl font-bold font-serif bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text text-center sm:text-left leading-snug">
                      Hello {user?.firstName}!
                    </p>
                    <p className="whitespace-pre-wrap text-[1.315rem] sm:text-xl lg:text-2xl mt-3 text-center sm:text-left text-muted-foreground">
                      I'm your AI Assistant! What would you like to learn today?
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Message boxes */}
            {/* <CourseAIBubble message={{ content: mockData }} /> */}
            {messages.map((message, index) => {
              return (
                <React.Fragment key={index}>
                  {message?.isAIResponse
                    ? tab === 'create'
                      ? (
                        <>
                          {(message?.messageFor === "course" || !message.messageFor) &&
                            <CourseAIBubble data={message} onContinueClick={() => handleContinueToCourse(message._id)} isContinue={isContinue} />
                          }
                          {message.messageFor === "test" &&
                            <TestSeriesAIBubble data={message} onContinueClick={() => handleContinueToCourse(message._id)} />
                          }
                        </>
                      )
                      : <ChatBubble data={message} />
                    : <ChatBubble data={message} />
                  }

                  {message?.isErrorMessage && <ErrorIndicator data={message} />}
                </React.Fragment>
              )
            })}

            {/* Typing Indicator */}
            {isTyping && <TypingIndicator />}

            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div
          className={`transition-all duration-500 ${(messages.length > 0 || (roomId && isMessagesLoading))
            ? "sticky bottom-0"
            : "flex-2 flex items-end justify-start"
            }`}
        >
          <div className="bg-background/80 w-full backdrop-blur-sm">
            <div className={`max-w-4xl w-full mx-auto px-2 sm:px-4 ${messages?.length === 0 ? "py-0" : "py-1"}`}>
              <div className="flex items-end justify-center p-2 sm:p-3 rounded-[10px] gap-2 sm:gap-3">
                {/* Input Box */}
                <div className="flex-1 relative rounded-[10px] transition-colors p-2 linear-background">
                  <textarea
                    ref={textareaRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder={tab === "create" ? "Generate your learning path" : "Ask me anything about your courses..."}
                    className="w-full resize-none rounded-[10px] border-none outline-none text-sm sm:text-base lg:text-lg p-2 bg-transparent leading-relaxed"
                    disabled={isTyping}
                  />

                  {/* Action Buttons */}
                  <div className="flex items-center gap-1 mt-1 flex-wrap">
                    <div>
                      {/* Create drop down */}
                      <div className="flex items-end">
                        <DropDown openState={isCreateDropdownOpen} onClose={() => setIsCreateDropDownOpen(false)} className="!w-fit mb-2">
                          <Button className="p-2" variant="secondary" onClick={() => handleCreateNav('course')} active={createMode === 'course'}>
                            <span className="text-primary"><Book size={15} /></span>
                            <span>Course</span>
                          </Button>
                          <Button className="p-2" variant="secondary" onClick={() => handleCreateNav('lecture')} active={createMode === 'lecture'}>
                            <span className="text-primary"><BookOpenText size={15} /></span>
                            <span>Lecture</span>
                          </Button>
                          <Button className="p-2" variant="secondary" onClick={() => handleCreateNav('test')} active={createMode === 'test'}>
                            <span className="text-primary"><NotebookText size={15} /></span>
                            <span>Test series</span>
                          </Button>
                        </DropDown>
                      </div>
                      <button
                        className={cn("h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 hover:bg-primary/20 rounded-[10px] flex items-center justify-center cursor-pointer gap-2", tab === 'create' && 'bg-primary/20', createMode && '!w-fit px-3')}
                        data-tooltip-id="assistant-tooltip"
                        data-tooltip-content={'Create new learning path'}
                        onClick={(e) => setIsCreateDropDownOpen(prev => !prev)}
                      >
                        <Plus className={cn("w-5 h-5 sm:w-5 sm:h-5 transition-all duration-200", isCreateDropdownOpen ? "rotate-45" : "rotate-0")} />
                        {createMode && <span>{createMode[0].toUpperCase() + createMode.slice(1)}</span>}
                      </button>
                    </div>
                    <button
                      className={cn("h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 hover:bg-primary/20 rounded-[10px] flex items-center justify-center cursor-pointer", tab === 'notebook' && 'bg-primary/20')}
                      data-tooltip-id="assistant-tooltip"
                      data-tooltip-content={'Discussion notebook'}
                      onClick={() => router.push('/notebook')}
                    >
                      <NotebookPen className="w-5 h-5 sm:w-5 sm:h-5" />
                    </button>
                    <button
                      className={cn("h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 hover:bg-primary/20 rounded-[10px] flex items-center justify-center cursor-pointer", tab === 'assistant' && 'bg-primary/20')}
                      data-tooltip-id="assistant-tooltip"
                      data-tooltip-content={'Course follow up'}
                      onClick={() => tab !== 'assistant' && router.push('/assistant?tab=assistant')}
                    >
                      <Hash className="w-5 h-5 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                </div>

                {/* Send Button */}
                <Button onClick={handleSendMessage} disabled={!inputValue.trim() || isTyping} className="w-[50px] h-[50px] rounded-full">
                  <ArrowUpFromDot className="w-8 h-8" strokeWidth={3} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Tooltip
        id="assistant-tooltip"
        place="bottom"
        delayShow={1000}
      />
    </React.Fragment>
  );
};

const TypingIndicator = () => {
  const texts = ["Creating your path", "Getting ready", "Preparing..."];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < texts.length - 1) {
      const timer = setTimeout(() => setIndex(index + 1), 5000);
      return () => clearTimeout(timer);
    }
  }, [index]);

  return (
    <div className="flex items-center min-h-[32px]">
      <Loader size={20} />
      <div className="ml-2 relative h-7 w-[180px] overflow-hidden">
        <div
          className="absolute left-0 top-0 transition-transform duration-500"
          style={{
            transform: `translateY(-${index * 1.75}rem)`,
          }}
        >
          {texts.map((text, i) => (
            <div
              key={i}
              className={cn(
                "h-7 flex items-center text-base font-medium transition-all duration-500",
                "bg-gradient-to-r bg-clip-text text-transparent gradient-assistant-indicator"
              )}
              style={{
                opacity: index === i ? 1 : 0.5,
                transition: "opacity 0.5s",
              }}
            >
              {text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


const ErrorIndicator = ({ data }: { data: Record<string, any> }) => {
  return (
    <div className="text-red-400 p-3 bg-[var(--primary-transparent)] border-red-300 border-1 rounded-xl flex items-center gap-3">
      <span>
        <CircleX size={15} />
      </span>
      <span>
        {data.message}
      </span>
    </div>
  )
}

const ChatBubble = ({ data }: { data: Record<string, any> }) => (
  <div className="flex justify-end">
    <div className="flex gap-3 max-w-[80%] flex-row-reverse">
      <div className="">
        <span><Avatar className="w-8 h-8" /></span>
      </div>
      <div className="rounded-2xl px-3 sm:px-4 py-2 sm:py-3 bg-secondary/40 border ml-2 sm:ml-4">
        <p className="whitespace-pre-wrap text-sm sm:text-base">
          {data.content?.message}
        </p>
      </div>
    </div>
  </div>
);

// course gen AI response
const CourseAIBubble = ({ data, onContinueClick, isContinue }: { data: Record<string, any>, onContinueClick: () => void, isContinue: boolean }) => {
  const courseData = data.content.courseMap;
  const courseMap = data.content.courseMap.weeks;
  // handle course map
  const [openWeek, setOpenWeek] = useState(false);
  const [openTopic, setOpenTopic] = useState(false);

  return (
    <div>
      <h5 className="text-[var(--text-light)] mb-3 italic">Your course is ready!</h5>
      {/* course details  */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <h5 className="font-bold text-2xl">
            {courseData?.course_title}
          </h5>
        </div>
        <p className="mb-4 text-muted-foreground">{courseData.course_description}</p>
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2 bg-[var(--card)] px-3 py-2 rounded-lg shadow-sm">
            <Clock className="w-5 h-5 text-purple-500" />
            <span className="font-medium">Duration:</span>
            <span className="font-semibold text-purple-700">{courseData?.duration_weeks} weeks</span>
          </div>
          <div className="flex items-center gap-2 bg-[var(--card)] px-3 py-2 rounded-lg shadow-sm">
            <BookOpenText className="w-5 h-5 text-pink-500" />
            <span className="font-medium">{courseData?.totalLectures} lectures</span>
            <span className="mx-1 text-gray-400">|</span>
            <GraduationCap className="w-5 h-5 text-red-500" />
            <span className="font-medium">{courseData?.totalQuizzes} quizzes</span>
          </div>
          <div className="flex items-center gap-2 bg-[var(--card)] px-3 py-2 rounded-lg shadow-sm">
            <Sparkles className="w-5 h-5 text-yellow-500" />
            <span className="font-medium">Level:</span>
            <Badge className="shadow">{courseData?.level}</Badge>
          </div>
        </div>
      </div>
      {/* Week details  */}
      <div className="mb-10">
        <h5 className="mb-3">Your course map: </h5>
        <div className="bg-[var(--card)] rounded-2xl p-2 sm:p-4">
          {courseMap.map((week: Record<string, any>, index: number) => (
            <div key={index} className="bg-[var(--primary-transparent)]  rounded-2xl mb-2 border-b overflow-hidden last:border-b">
              {/* week component */}
              <div className="p-3 cursor-pointer hover-active-effect" onClick={() => setOpenWeek(prev => prev === week.week_key ? null : week.week_key)}>
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold text-[var(--primary)] text-lg">Week {week.week_number}</div>
                  <ChevronDown size={15} className={cn(week.week_key === openWeek ? 'rotate-180' : 'rotate-0', 'transition-all duration-400')} />
                </div>
                <div className="line-clamp-1">{week.week_title}</div>
              </div>

              <div className={cn(week.week_key === openWeek ? 'max-h-[100em]' : 'max-h-[0em]', 'transition-all duration-400')}>
                {week.topics.map((topic: Record<string, any>, index2: number) => (
                  <div key={index2} className=" bg-[var(--card)] mb-1 cursor-pointer overflow-hidden">
                    {/* topic component */}
                    <div key={index2} className="flex justify-between gap-2 p-3 hover-active-effect" onClick={() => setOpenTopic(prev => prev === topic.topic_key ? null : topic.topic_key)}>
                      <div className="flex gap-2">
                        <span><NotebookText size={18} color="var(--primary)" /></span>
                        <div className="line-clamp-2">{topic.topic_title}</div>
                      </div>
                      <ChevronDown size={15} className={cn(topic.topic_key === openTopic ? 'rotate-180' : 'rotate-0', 'transition-all duration-400')} />
                    </div>

                    <div className={cn(topic.topic_key === openTopic ? 'max-h-[100em] pb-3' : 'max-h-[0em]', 'transition-all duration-400')}>
                      {/* Lecture component  */}
                      {topic.lectures.map((lecture: Record<string, any>, index3: number) => (
                        <div key={lecture.key || index3} className="flex items-center gap-2 p-3 hover-active-effect hover:bg-[#5820c01e]">
                          <span className="flex items-center justify-center w-6 h-6">
                            <BookOpenText className="w-5 h-5" strokeWidth={2} color="var(--primary)" />
                          </span>
                          <h5 className="line-clamp-2">{lecture.label}</h5>
                        </div>
                      ))}
                      {/* Quiz component */}
                      <div className="flex items-center gap-2 p-3 hover-active-effect hover:bg-[#5820c01e]">
                        <span className="flex items-center justify-center w-6 h-6">
                          <GraduationCap className="w-5 h-5" strokeWidth={2} color="var(--primary)" />
                        </span>
                        <h5 className="text-md line-clamp-2">{topic.quiz.label}</h5>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button onClick={onContinueClick} disabled={isContinue}>
          {isContinue && <Loader size={15} />}
          {isContinue
            ? <span>Loading...</span>
            : <>
              <span>{data?.isMapUsed ? "Go to course" : "Continue to Course"}</span>
              <Book size={15} />
            </>}
        </Button>
        <Button variant="outline">
          <span>Modify course</span>
        </Button>
      </div>
    </div>
  )
}

// test series AI response
const TestSeriesAIBubble = ({ data, onContinueClick }: { data: Record<string, any>, onContinueClick: () => void }) => {
  const testData = data.content.testSeries;
  const testMap = data.content.testSeries.testMap;

  // handle course map
  const [openTopic, setOpenTopic] = useState(false);

  // handle continue
  const [isContinue, setIsContinue] = useState(false);
  const handleContinue = async () => {
    setIsContinue(true);
    await onContinueClick();
    setIsContinue(false);
  }
  return (
    <div>
      <h5 className="text-[var(--text-light)] mb-3 italic">Your test series is ready!</h5>
      {/* test details  */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <h5 className="font-bold text-2xl">
            {testData?.test_series_title}
          </h5>
        </div>
        <p className="mb-4 text-muted-foreground">{testData.test_series_description}</p>
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2 bg-[var(--card)] px-3 py-2 rounded-lg shadow-sm">
            <Clock className="w-5 h-5 text-purple-500" />
            <span className="font-medium">Durations:</span>
            <span className="font-semibold text-purple-700">{testData?.duration_days} days</span>
          </div>
          <div className="flex items-center gap-2 bg-[var(--card)] px-3 py-2 rounded-lg shadow-sm">
            <GraduationCap className="w-5 h-5 text-red-500" />
            <span className="font-medium">{testData?.totalTests} tests</span>
          </div>
          <div className="flex items-center gap-2 bg-[var(--card)] px-3 py-2 rounded-lg shadow-sm">
            <Sparkles className="w-5 h-5 text-yellow-500" />
            <span className="font-medium">Level:</span>
            <Badge className="shadow">{testData?.level}</Badge>
          </div>
        </div>
      </div>
      {/* Test series map */}
      <div className="mb-10">
        <h5 className="mb-3">Your Test sets: </h5>
        <div className="bg-[var(--card)] rounded-2xl p-2 sm:p-4">
          {testMap.map((topic: Record<string, any>, index: number) => (
            <div key={index} className="bg-[var(--primary-transparent)]  rounded-2xl mb-2 border-b overflow-hidden last:border-b">
              {/* week component */}
              <div className="p-3 cursor-pointer hover-active-effect" onClick={() => setOpenTopic(prev => prev === topic.topic_key ? null : topic.topic_key)}>
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold text-[var(--primary)] text-lg">Test set {index + 1}</div>
                  <ChevronDown size={15} className={cn(topic.topic_key === openTopic ? 'rotate-180' : 'rotate-0', 'transition-all duration-400')} />
                </div>
                <div className="line-clamp-1">{topic.topic_title}</div>
              </div>

              <div className={cn(topic.topic_key === openTopic ? 'max-h-[100em] pb-3' : 'max-h-[0em]', 'transition-all duration-400')}>
                {/* Quiz component  */}
                {topic.tests.map((test: Record<string, any>, index3: number) => (
                  <div key={test.key || index3} className="flex items-center gap-2 p-3 hover-active-effect hover:bg-[#5820c01e]">
                    <span className="flex items-center justify-center w-6 h-6">
                      <GraduationCap className="w-5 h-5" strokeWidth={2} color="var(--primary)" />
                    </span>
                    <h5 className="line-clamp-2">{test.label}</h5>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Buttons */}
      <div className="flex flex-wrap items-center gap-4">
        <Button onClick={handleContinue} disabled={isContinue}>
          {isContinue && <Loader size={15} />}
          {isContinue
            ? <span>Loading...</span>
            : <>
              <span>{data?.isMapUsed ? "Go to test" : "Start test series"}</span>
              <NotebookText size={15} />
            </>}
        </Button>
        <Button variant="outline">
          <span>Modify test sets</span>
        </Button>
      </div>
    </div>
  )
};
