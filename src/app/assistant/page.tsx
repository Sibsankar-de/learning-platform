"use client";
import React, { useState, useRef, useEffect, useContext, useLayoutEffect, useCallback } from "react";
import { Sparkles, ArrowUpFromDot, Hash, Plus, ChevronDown, BookOpenText, GraduationCap, NotebookText, CircleX, Book, NotebookPen, Clock, BookCheck, AudioLines, TextSelect, Copy, ThumbsUp, ThumbsDown, Check, MessageSquareQuote, Highlighter, Quote, CornerDownRight, X, MessageSquareWarning } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { ScrollArea } from "../../components/ui/scroll-area";
import { Avatar } from "@/components/ui/avatar";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Tooltip } from "react-tooltip";
import { cn } from "@/components/ui/utils";
import { Badge } from "@/components/ui/badge";
import axios from "axios";
import AuthContext from "@/contexts/authcontext";
import ThreeDotSpinner, { Loader } from "@/components/ui/loader";
import { DropDown } from "@/components/ui/dropDown";
import AssistantRoomContext from "./assistantLayoutContext";
import { useNavigation } from "@/hooks/navigation-control";
import { Markdown } from "@/components/ui/markdown";
import { toast } from "react-toastify";
import removeMd from "remove-markdown";
import safeWithEscapeText from "@/helpers/safeWithEscapeText";

export default function AssistantPage() {
  const router = useRouter();
  const { addParam } = useNavigation();
  const searchParams = useSearchParams();
  // search params
  const tabParam = searchParams.get('tab');
  const mode = searchParams.get('mode');
  const roomIdParam = searchParams.get('room');
  const contentId = searchParams.get('contentId');
  const contentType = searchParams.get('contentType');

  // fetch user
  const { user } = useContext(AuthContext)!;
  // get parent data
  const { setCurrentRoom, roomList, setRoomList, currentRoom } = useContext(AssistantRoomContext)!;

  // tab type
  const [tab, setTab] = useState('');
  const [createMode, setCreateMode] = useState('');
  const [roomId, setRoomId] = useState('');

  useEffect(() => {
    // update params states
    if (!tabParam)
      setTab('ask');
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

    if (roomIdParam !== null) setRoomId(roomIdParam);
  }, [tabParam, roomIdParam, mode]);

  // handle create dropdown
  const [isCreateDropdownOpen, setIsCreateDropDownOpen] = useState(false);
  const handleCreateNav = (opt: string) => {
    setCreateMode(opt);
    router.push(`/assistant?tab=create&mode=${opt}`);
    setIsCreateDropDownOpen(false);
  }

  // handle messages and room
  const [messages, setMessages] = useState<Record<string, any>[]>([]);
  const [modificationContext, setModificationContext] = useState<Record<string, any> | null>(null);
  const [selectedContent, setSelectedContent] = useState<Record<string, any> | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isInitiating, setIsInitiating] = useState(false);
  const [askResponse, setAskResponse] = useState<Record<string, any>>({});
  const [selectedDoubtContext, setSelectedDoubtContext] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // handle text area
  useEffect(() => {
    const maxHeight = 150; // px, adjust as needed
    if (textareaRef.current) {
      const initHeight = "50px";
      textareaRef.current.style.height = initHeight;
      const newHeight = Math.min(textareaRef.current.scrollHeight, maxHeight);
      textareaRef.current.style.height = `${newHeight}px`;
      textareaRef.current.style.overflowY = textareaRef.current.scrollHeight > maxHeight ? "auto" : "hidden";
    }
  }, [inputValue]);

  const [isMessagesLoading, setIsMessagesLoading] = useState(false);
  // refresh the messages list
  useEffect(() => {
    setMessages([]);
    setModificationContext(null);
    if (!roomIdParam) {
      setRoomId('');
      setCurrentRoom(null);
    }
  }, [tabParam, mode, contentId, contentType]);

  // fetch messages when roomid changes
  useEffect(() => {
    const fetchMessages = async () => {
      setMessages([]);
      setIsMessagesLoading(true);
      try {
        await axios.get(`/api/assistant/get-room-chats?roomId=${roomIdParam}`)
          .then((res) => {
            const list = res.data.data;
            if (list && list.length > 0) {
              setMessages(list);
              // set the last message as context for create type rooms
              const lastMessage = list[list.length - 1];

              if (tab === 'create' && lastMessage?.isAIResponse && !lastMessage.isMapUsed)
                setModificationContext(lastMessage);
            }
          })
      } catch (error) {
        router.push('/assistant');
      };
      setIsMessagesLoading(false);
    };

    if (roomIdParam) {
      fetchMessages();
    };
  }, [roomIdParam, tab]);

  // fetch selected content on selection
  const [isSelectionLoading, setIsSelectionLoading] = useState(false);
  const handleSelect = async (content: any) => {
    let id = content._id;
    let type = content.type;
    if (!id || !type) return;
    // add the things to param
    addParam('contentType', type);
    addParam('contentId', id);

    // fetch content
    try {
      setIsSelectionLoading(true);
      await axios.get(`/api/assistant/get-content?id=${id}&type=${type}`)
        .then((res) => {
          const data = res.data.data
          setSelectedContent({ ...data, type });
        })
    } catch (error) {

    }
    setIsSelectionLoading(false);
  }
  // fetch content on load
  useEffect(() => {
    setSelectedContent(null);
    if (!contentId || !contentType) return;
    handleSelect({ _id: contentId, type: contentType });
  }, [contentId, contentType, tab]);

  // add new room to rrom list
  function addNewRoom(id: string, title: string, roomType: string, createType?: string, askFor?: any) {
    const newRoom = {
      _id: id,
      title,
      roomType,
      createType,
      askFor
    };
    addParam('room', id);
    setRoomList([newRoom, ...(roomList || [])]);
    setRoomId(id);
  };

  // handle course create message
  const handleCourseCreateResponse = async (prompt: string) => {
    let payLoads: Record<string, any> = {
      userPrompt: prompt,
      roomId
    }
    // add the context for modifications
    if (modificationContext) {
      payLoads.suggestion = modificationContext?.content?.courseMap;
      payLoads.suggestionMessageId = modificationContext?._id
    }
    try {
      await axios.post('/api/course/create-map', payLoads)
        .then((res) => {
          const courseMessage = res.data.data;
          if (!roomId) {
            addNewRoom(courseMessage.roomId, courseMessage?.content?.courseMap?.course_title || "", 'create', 'course');
          }
          // add in the message list
          setMessages(prev => ([...prev, courseMessage]));
        });
    } catch (error) {
      const errorMessage = {
        message: "Something went wrong during course map creation. Please retry again.",
        isErrorMessage: true
      }
      setMessages(prev => ([...prev, errorMessage]));
    }
  };

  // handle test series create message
  const handleTestSeriesCreateResponse = async (prompt: string) => {
    let payLoads: Record<string, any> = {
      userPrompt: prompt,
      roomId
    }
    // add the context for modifications
    if (modificationContext) {
      payLoads.suggestion = modificationContext?.content?.courseMap;
      payLoads.suggestionMessageId = modificationContext?._id
    }
    try {
      await axios.post('/api/test-series/create-map', payLoads)
        .then((res) => {
          const testMessage = res.data.data;
          if (!roomId) {
            addNewRoom(testMessage.roomId, testMessage?.content?.testSeries?.test_series_title || "", 'create', 'test');
          }
          // add new message
          setMessages(prev => ([...prev, testMessage]));
        });
    } catch (error) {
      const errorMessage = {
        message: "Something went wrong during test series creation. Please retry again.",
        isErrorMessage: true
      }
      setMessages(prev => ([...prev, errorMessage]));
    }
  };

  // handle ask doubt message
  const handleAskDoubt = async (prompt: string, contentId: string, contentType: string) => {
    if (!prompt || !contentId || !contentType) return;

    try {
      setIsInitiating(true);
      setAskResponse({});
      const res = await fetch("/api/assistant/ask-doubt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userPrompt: prompt,
          contentId,
          contentType,
          roomId,
          doubtContext: selectedDoubtContext || ""
        }),
      });

      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      // Read chunks as they arrive
      let i = 0;
      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;

        const token = decoder.decode(value, { stream: true });
        let chunkValue = "";
        if (i === 0) {
          setIsInitiating(false);
          // parse the first token
          const parsedToken = JSON.parse(token || "{}");
          chunkValue = parsedToken?.chunk || "";

          // add the room
          if (!roomId) {
            addNewRoom(parsedToken?.roomId, parsedToken?.roomTitle, "ask", "", { contentType: selectedContent?.type, contentId: selectedContent?._id });
          }
          // set new message
          const newMessage = {
            _id: parsedToken?.messageId || messages.length,
            roomId: parsedToken?.roomId,
            messageFor: "ask",
            content: {
              message: chunkValue,
            },
            isAIResponse: true,
            isGenerating: true,
          };
          setMessages(prev => ([...prev, newMessage]));
          setAskResponse(newMessage);
        } else {
          chunkValue = token;
          // update the response
          setAskResponse(prev => ({
            ...prev,
            content: {
              message: prev.content.message + chunkValue,
            },
            isGenerating: !done
          }));
        }

        i += 1;
      }
    } catch (err) {
      console.error("Error reading stream:", err);
      setIsGenerating(false);
    }
  }

  // update the message list on change the askResponse
  useEffect(() => {
    if (askResponse && Object.keys(askResponse).length > 0) {
      let updatedList = messages;
      const ind = updatedList.findIndex((m: any) => m?._id === askResponse?._id);
      if (ind !== -1) {
        updatedList[ind] = askResponse;
      }
      setMessages(updatedList);
    }
  }, [askResponse]);

  // handle send messeges
  const handleSendMessage = async (userPrompt?: string) => {
    const prompt = userPrompt || inputValue.trim();
    if (!prompt) return;

    // add user messages into messages list
    const userMessage = {
      _id: messages?.length || 0,
      content: {
        message: prompt
      },
      isAIResponse: false,
      askContext: selectedDoubtContext
    };
    setMessages([...messages, userMessage]);

    setIsGenerating(true);
    setInputValue("");
    setSelectedDoubtContext("");
    // handle functions based on tab
    if (tab === 'create') {
      if (createMode === 'course')
        await handleCourseCreateResponse(prompt);
      else if (createMode === 'test')
        await handleTestSeriesCreateResponse(prompt);
    };
    if ((tab === 'ask' && selectedContent?._id && selectedContent?.type)) {
      await handleAskDoubt(prompt, selectedContent._id, selectedContent.type);
    }

    setIsGenerating(false);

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
  const [autoScroll, setAutoScroll] = useState(true);
  const initialLoadRef = useRef(true);

  // Scroll to bottom when messages change (if autoScroll is true)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (autoScroll) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: initialLoadRef.current ? "auto" : "smooth",
      });
    }

    if (initialLoadRef.current) initialLoadRef.current = false;
  }, [messages, autoScroll]);

  // Detect user scroll interruptions
  const handleScroll = () => {
    const container = containerRef.current;
    if (!container) return;

    const isAtBottom =
      container.scrollHeight - container.scrollTop <= container.clientHeight + 20;

    setAutoScroll(isAtBottom);
  };

  // Scroll to bottom on mount (no smooth)
  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "auto",
      });
    }
    initialLoadRef.current = false;
  }, []);

  // handle textarea placeholder
  const [textAreaPlaceHolder, setTextAreaPlaceholder] = useState("");
  useEffect(() => {
    if (tab === "create") {
      if (modificationContext) setTextAreaPlaceholder("Write modification follow-up...");
      else if (currentRoom?.isCreateActive) setTextAreaPlaceholder("Ask any doubts...");
      else setTextAreaPlaceholder("Create your personalized learning path");
    } else {
      setTextAreaPlaceholder(`Ask me anything about your ${selectedContent?.type}...`)
    }
  }, [tab, modificationContext, currentRoom, createMode, selectedContent]);

  return (
    <React.Fragment>
      <div className="flex-1 flex flex-col">

        {/* Selected content badge for ask */}
        {selectedContent &&
          <div className="p-2 fixed top-[62px] right-0 z-30">
            <Badge variant={'outline'} className="text-md font-normal p-2 px-3 flex items-center gap-2 rounded-2xl md:max-w-lg max-w-[60vw]">
              <div>
                {selectedContent.type === 'course'
                  ? <Book size={17} className="text-blue-400" />
                  : <NotebookText size={17} className="text-green-400" />
                }
              </div>
              <div className="line-clamp-1">{selectedContent.title}</div>
            </Badge>
          </div>
        }

        <div className="max-h-[calc(100vh-62px)] grid grid-rows-[1fr_auto]">
          {/* Chat Content */}
          <div className="flex-1 px-5 sm:px-4 py-4 sm:py-6 overflow-y-auto" ref={containerRef} onScroll={handleScroll} >
            <div className={cn("max-w-4xl mx-auto space-y-6 mt-12", (messages.length > 0 || (roomId && isMessagesLoading)) && "min-h-screen")}>
              {/* Assistant Welcome */}
              {(messages?.length === 0 && !isMessagesLoading) && (
                <div className="flex justify-center sm:justify-start mt-6 sm:mt-10 px-3 sm:px-6">
                  <div className="flex gap-3 w-full max-w-[95%] sm:max-w-[80%]">
                    <div className="w-full rounded-2xl px-3 sm:px-6 py-4 flex flex-col justify-center mt-[5vh] sm:mt-[8vh] lg:mt-[10vh]">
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
              <div>
                {messages.map((message, index) => {
                  return (
                    <React.Fragment key={index}>
                      {message?.isAIResponse
                        ? tab === 'create'
                          ? (
                            <>
                              {(message?.messageFor === "course" || !message.messageFor) &&
                                <CourseAIBubble
                                  data={message}
                                  onClickModify={() => textareaRef.current?.focus()}
                                />
                              }
                              {message.messageFor === "test" &&
                                <TestSeriesAIBubble
                                  data={message}
                                  onClickModify={() => textareaRef.current?.focus()}
                                />
                              }
                            </>
                          )
                          : <DoubtAskAIBubble
                            data={message}
                            isGenerating={isGenerating}
                            onSelectAsk={text => {
                              setSelectedDoubtContext(text);
                              textareaRef.current?.focus();
                            }}
                            onSelectExplain={(text) => {
                              handleSendMessage(`Explain this section in details-\n${text?.trim()}
                              `);
                            }}
                          />
                        : <UserChatBubble data={message} />
                      }

                      {message?.isErrorMessage && <ErrorIndicator data={message} />}
                    </React.Fragment>
                  )
                })}

                {/* Typing Indicator */}
                {isGenerating && <GenerationIndicator type={tab} isInitiating={isInitiating} />}

                <div ref={messagesEndRef} />
              </div>
            </div>
          </div>

          {/* Input Area */}
          {isSelectionLoading
            ? <div className="max-w-4xl w-full mx-auto p-4 flex items-center gap-2"><Loader size={10} /> <span>Loading content...</span></div>
            : (tab === "ask" && !selectedContent)
              ? <ContentSelectorDropdown onSelect={handleSelect} />
              : <div
                className={`transition-all duration-500 ${(messages.length > 0 || (roomId && isMessagesLoading))
                  ? "sticky bottom-0"
                  : "flex-2 flex items-end justify-start"
                  }`}
              >
                <div className="bg-background/80 w-full backdrop-blur-sm">
                  <div className={`max-w-4xl w-full mx-auto px-2 sm:px-4 ${messages?.length === 0 ? "py-0" : "pb-1"}`}>
                    <div className="flex items-end justify-center p-2 !pt-1 sm:p-3 rounded-[10px] gap-2 sm:gap-3">

                      {/* Input Box */}
                      <div className="flex-1 relative rounded-[10px] transition-colors p-2 linear-background">
                        {/* contexts */}
                        {selectedDoubtContext &&
                          <div className="flex items-start justify-between gap-2 w-full bg-card/60 p-2 rounded-xl">
                            <div className="flex items-start gap-2">
                              <div><CornerDownRight size={15} /></div>
                              <p className="line-clamp-2 text-sm text-[var(--text-light)]">{selectedDoubtContext}</p>
                            </div>
                            <Button variant="none" className="p-1" onClick={() => setSelectedDoubtContext("")}><X size={15} /></Button>
                          </div>
                        }

                        {/* text area */}
                        <textarea
                          ref={textareaRef}
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          onKeyDown={handleKeyPress}
                          placeholder={textAreaPlaceHolder}
                          className="w-full h-[50px] resize-none rounded-[10px] border-none outline-none text-sm sm:text-base lg:text-lg p-2 bg-transparent leading-relaxed"
                          disabled={isGenerating || isMessagesLoading}
                        />

                        {/* Action Buttons */}
                        <div className="flex justify-between items-end">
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
                              className={cn("h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 hover:bg-primary/20 rounded-[10px] flex items-center justify-center cursor-pointer", tab === 'ask' && 'bg-primary/20')}
                              data-tooltip-id="assistant-tooltip"
                              data-tooltip-content={'Ask anything'}
                              onClick={() => tab !== 'ask' && router.push('/assistant?tab=ask')}
                            >
                              <Hash className="w-5 h-5 sm:w-5 sm:h-5" />
                            </button>
                          </div>
                          <div>
                            {inputValue.length > 0
                              ? <Button onClick={() => handleSendMessage()} disabled={!inputValue.trim() || isGenerating} className="w-[35px] h-[35px] p-0 rounded-full justify-center">
                                <ArrowUpFromDot className="w-5 h-5" strokeWidth={3} />
                              </Button>
                              : <Button disabled={inputValue.trim().length > 0} className="w-[35px] h-[35px] p-0 rounded-full justify-center">
                                <AudioLines className="w-5 h-5" strokeWidth={3} />
                              </Button>
                            }
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
          }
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

const GenerationIndicator = ({ type = 'create', isInitiating = false }: { type?: string, isInitiating?: boolean }) => {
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
      {type === 'create'
        ? <>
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
        </>
        : <>
          <ThreeDotSpinner dotSize={7} gap={4} />
          {isInitiating &&
            <div
              className={cn(
                "ml-4 h-7 flex items-center text-base font-medium transition-all duration-500",
                "bg-gradient-to-r bg-clip-text text-transparent gradient-assistant-indicator"
              )}
              style={{
                opacity: 1,
                transition: "opacity 0.5s",
              }}
            >
              Generating response...
            </div>}
        </>
      }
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

// user chat bubble
const UserChatBubble = ({ data }: { data: Record<string, any> }) => (
  <div className="flex justify-end mb-7">
    <div className="grid grid-cols-[1fr_auto] gap-3 max-w-[80%]">
      <div className="flex flex-col items-end">
        {data?.askContext &&
          <div className="flex items-start gap-2 bg-card/50 p-2 rounded-xl mb-1">
            <div><CornerDownRight size={15} /></div>
            <div className="text-sm text-[var(--text-light)] line-clamp-5">{data?.askContext}</div>
          </div>
        }
        <div className="rounded-2xl px-3 sm:px-4 py-2 sm:py-3 bg-secondary/40 border ml-2 sm:ml-4 w-fit">
          <p className="whitespace-pre-wrap">
            {data.content?.message}
          </p>
        </div>
      </div>
      <div>
        <Avatar className="w-8 h-8" />
      </div>
    </div>
  </div>
);

// course gen AI response
const CourseAIBubble = ({ data, onClickModify }: { data: Record<string, any>, onClickModify: () => void }) => {
  const router = useRouter();

  const courseData = data.content.courseMap;
  const courseMap = data.content.courseMap.weeks;
  // handle course map
  const [openWeek, setOpenWeek] = useState(false);
  const [openTopic, setOpenTopic] = useState(false);

  // handle continue to course
  const [isContinue, setIsContinue] = useState(false);
  const handleContinueToCourse = async () => {
    if (!data || !data?._id) return;
    setIsContinue(true);
    // continue if already test series created
    if (data?.isMapUsed) {
      router.push(`/course/${courseData.course_key}`);
      return;
    }

    try {
      const payLoads = {
        roomId: data.roomId,
        messageId: data._id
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
        {!data?.isModified &&
          <Button onClick={handleContinueToCourse} disabled={isContinue}>
            {isContinue && <Loader size={15} />}
            {isContinue
              ? <span>Loading...</span>
              : <>
                <span>{data?.isMapUsed ? "Go to course" : "Continue to Course"}</span>
                <Book size={15} />
              </>}
          </Button>
        }
        {/* Allow modification if map is not used */}
        {!data?.isModified && (!data?.isMapUsed ?
          <Button variant="outline" onClick={onClickModify}>
            <span>Modify course</span>
          </Button>
          :
          <Button variant="outline" onClick={onClickModify}>
            <span>Ask a doubt</span>
          </Button>
        )}
      </div>
    </div>
  )
}

// test series AI response
const TestSeriesAIBubble = ({ data, onClickModify }: { data: Record<string, any>, onClickModify: () => void }) => {
  const router = useRouter();
  // test series data
  const testData = data.content.testSeries;
  const testMap = data.content.testSeries.testMap;
  const finalAssessment = data.content.testSeries.final_assessment;

  // handle course map
  const [openTopic, setOpenTopic] = useState(false);

  // handle continue
  const [isContinue, setIsContinue] = useState(false);
  const handleContinue = async () => {
    if (!data || !data?._id) return;
    setIsContinue(true);
    // continue if already test series created
    if (data?.isMapUsed) {
      router.push(`/test-series/${testData.test_series_key}`);
      return;
    }

    try {
      const payLoads = {
        roomId: data.roomId,
        messageId: data._id
      };

      await axios.post('/api/test-series/create', payLoads)
        .then((res) => {
          const testSeriesKey = res.data.data.testSeriesKey;
          router.push(`/test-series/${testSeriesKey}`)
        });
    } catch (error) {
      setIsContinue(false);
    }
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
              {/* Topic component */}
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

          {/* final assessment */}
          {finalAssessment &&
            <div className="bg-[var(--primary-transparent)]  rounded-2xl mb-2 border-b overflow-hidden last:border-b">
              {/* Topic component */}
              <div className="p-3 cursor-pointer hover-active-effect">
                <div className="flex items-center gap-2">
                  <div><BookCheck size={25} className="text-red-400" /></div>
                  <div>
                    <div className="font-bold text-[var(--primary)] text-lg flex items-center gap-2 ">Final assessment</div>
                    <div className="line-clamp-1">{finalAssessment.title}</div>
                  </div>
                </div>
              </div>
            </div>
          }

        </div>
      </div>
      {/* Buttons */}
      <div className="flex flex-wrap items-center gap-4">
        {!data?.isModified &&
          <Button onClick={handleContinue} disabled={isContinue}>
            {isContinue && <Loader size={15} />}
            {isContinue
              ? <span>Loading...</span>
              : <>
                <span>{data?.isMapUsed ? "Go to test" : "Start test series"}</span>
                <NotebookText size={15} />
              </>}
          </Button>
        }
        {/* Allow modification if map is not used */}
        {!data?.isModified && (!data?.isMapUsed ?
          <Button variant="outline" onClick={onClickModify}>
            <span>Modify Test sets</span>
          </Button>
          :
          <Button variant="outline" onClick={onClickModify}>
            <span>Ask a doubt</span>
          </Button>
        )}
      </div>
    </div>
  )
};

// ask ai bubble
const DoubtAskAIBubble = ({ data, isGenerating, onSelectAsk, onSelectExplain }: { data: Record<string, any>, isGenerating: boolean, onSelectAsk: (text: string) => void, onSelectExplain: (text: string) => void }) => {
  const message = data?.content?.message || "";
  const plainedText = removeMd(message);
  const textBoxRef = useRef<HTMLDivElement | null>(null);

  // handle copy text
  const [isCopied, setIsCopied] = useState(false);
  const handleCopy = async () => {
    const text = textBoxRef.current?.innerText || "";
    if (!text) return;
    try {
      await navigator?.clipboard?.writeText(text);
      setIsCopied(true);
      toast.info("Text copied to clipboard");
      setTimeout(() => setIsCopied(false), 2500);
    } catch (error) {
      toast.error("Failed to copy");
    }
  };

  // Function to count which occurrence the selected text is
  const getOccurrenceIndex = (text: string, fullText: string): number => {
    const safeText = safeWithEscapeText(text);
    const regex = new RegExp(safeText, "gi");
    let count = 0;
    let match;
    const selection = window.getSelection()?.toString();

    while ((match = regex.exec(fullText)) !== null) {
      count++;
      if (match[0] === selection) {
        return count;
      }
    }
    return 1; // fallback
  };

  // highlights and notes
  const [highlights, setHighlights] = useState<Record<string, any>[]>([]);
  const [triggerChange, setTriggerChange] = useState(0);

  // handle selection
  const [selectedText, setSelectedText] = useState("");
  const [buttonPosition, setButtonPosition] = useState<{ x: number; y: number } | null>(null);
  const [showButton, setShowButton] = useState(false);

  // handle selection
  const handleSelection = useCallback((data: any) => {
    const { text, top, left } = data || {};
    if (text && text?.length > 0) {
      setSelectedText(text);
      setShowButton(true);
    } else {
      setShowButton(false);
    }
    if (top && left) {

      setButtonPosition({ x: left, y: top });
    }
    else setButtonPosition(null);
  }, []);


  // handle selection box
  const selectionBoxRef = useRef<HTMLDivElement | null>(null);

  if (!data) return null;
  return (
    <div className="w-full mb-12 mt-8">
      <div className="mb-3 relative" ref={textBoxRef}>
        <AskBubbleContentWraper key={triggerChange} onSelect={handleSelection} >
          <Markdown key={triggerChange} text={message} expanded highlights={highlights} />
        </AskBubbleContentWraper>
        {/* Options on select */}
        {(showButton && buttonPosition) &&
          <div
            ref={selectionBoxRef}
            className="absolute"
            style={{
              top: `${buttonPosition.y + window.scrollY}px`,
              left: `${buttonPosition.x}px`,
              transform: "translate(-50%, -100%)",
            }}
          >
            <div className="flex flex-col items-center ask-bubble-selection">
              <div className="bg-gray-900/50 backdrop-blur-xl border-2 border-border p-1 rounded-xl flex items-center gap-1 shadow-lg shadow-card/20">
                <Button
                  variant="outline"
                  className="text-sm"
                  onClick={() => {
                    onSelectAsk(selectedText);
                    setShowButton(false);
                  }}
                >
                  <MessageSquareQuote size={15} />
                  Ask
                </Button>
                <Button
                  variant="outline"
                  className="text-sm"
                  onClick={() => {
                    onSelectExplain(selectedText);
                    setShowButton(false);
                  }}
                >
                  <MessageSquareWarning size={15} />
                  Explain
                </Button>
              </div>
            </div>
          </div>
        }
      </div>
      {/* Bottom pane */}
      {!data?.isGenerating &&
        <div className="flex items-center gap-2">
          <Button variant="none" className="p-1.5 hover:bg-card/70" tooltip="Copy" onClick={handleCopy} disabled={isCopied}>
            {isCopied ? <Check size={15} /> : <Copy size={15} />}
          </Button>
          <Button variant="none" className="p-1.5 hover:bg-card/70" tooltip="Like"><ThumbsUp size={15} /></Button>
          <Button variant="none" className="p-1.5 hover:bg-card/70" tooltip="Dislike"><ThumbsDown size={15} /></Button>
        </div>
      }
    </div>
  )
}
// markdown component
const AskBubbleContentWraper = React.memo(function Child({ children, onSelect }: { children: React.ReactNode, onSelect: (obj: any) => void }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleSelectionChange = () => {
      const selection = window.getSelection();
      const text = selection?.toString().trim();

      // Ensure the selection is inside the container
      if (
        !selection ||
        !text ||
        !containerRef.current ||
        !containerRef.current.contains(selection.anchorNode)
      ) {
        onSelect(null);
        return;
      }

      // Safe to calculate position
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();

      const top = rect.top - containerRect.top - 10;
      const left = rect.left - containerRect.left + rect.width / 2 - 50;

      onSelect({ text, top, left });
    };

    document.addEventListener("selectionchange", handleSelectionChange);

    // Hide when tapping outside the container
    const handleTouchStart = (e: TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onSelect(null);
      }
    };
    document.addEventListener("touchstart", handleTouchStart);

    return () => {
      document.removeEventListener("selectionchange", handleSelectionChange);
      document.removeEventListener("touchstart", handleTouchStart);
    };
  }, []);


  // prevents children re-rendering
  const initialChildren = useRef<React.ReactNode>(children);

  useEffect(() => {
    initialChildren.current = children;
  }, [children]);

  return (
    <div ref={containerRef}>
      {initialChildren.current}
    </div>
  );
});

// assistant page content selector
const ContentSelectorDropdown = ({ onSelect }: { onSelect: ((data: any) => void) }) => {
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  // fetch content list
  const [contentList, setContentList] = useState<Record<string, any>[] | null>(null);
  useEffect(() => {
    (async () => {
      try {
        await axios.get("/api/assistant/content-list")
          .then(res => {
            const list = res.data.data;
            if (list) setContentList(list);
          })
      } catch (error) {

      }
    })();
  }, []);

  return (
    <div className="max-w-4xl w-full mx-auto p-4">
      <div className="bg-card/30 p-4 rounded-xl mb-6">
        <h5 className="text-xl flex items-center gap-3 mb-4">
          <TextSelect className="text-primary" />
          Get your learning doubts resolved
        </h5>
        <div className="relative">
          <Button variant="none" className="bg-card/40 p-3 rounded-xl w-full justify-between cursor-pointer" onClick={() => setIsDropdownOpen(prev => !prev)}>
            <span>Select a Course or Test Series to ask doubt</span>
            <ChevronDown size={15} className={cn("transition-all duration-200", isDropdownOpen ? "rotate-180" : "rotate-0")} />
          </Button>
          <DropDown openState={isDropdownOpen} className="w-full mt-2 !border-0" onClose={() => setIsDropdownOpen(false)}>
            <div className="p-1 overflow-y-auto">
              {!contentList && <div className="text-center p-3">Loading contents...</div>}
              {contentList?.map((item: any, index: number) => (
                <div
                  key={index}
                  className="p-3 flex items-center gap-2 text-lg cursor-pointer hover:bg-primary/20 rounded-xl"
                  onClick={() => {
                    onSelect(item);
                    setIsDropdownOpen(false);
                  }}
                >
                  {item?.type === 'course'
                    ? <Book size={17} className="text-blue-400" />
                    : <NotebookText size={17} className="text-green-400" />
                  }
                  <div className="line-clamp-2">{item?.title}</div>
                </div>
              ))}
              {contentList?.length === 0 &&
                <div className="flex flex-col justify-center">
                  <p className="mb-2">No contents found!</p>
                  <Button>
                    <Plus size={15} />
                    Create course
                  </Button>
                </div>
              }
            </div>
          </DropDown>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <Button variant="outline" className="rounded-3xl" onClick={() => router.push('/assistant?tab=create&mode=course')}>
          <Book size={15} className="text-blue-400" />
          Create course
        </Button>
        <Button variant="outline" className="rounded-3xl" onClick={() => router.push('/assistant?tab=create&mode=test')}>
          <NotebookText size={15} className="text-green-400" />
          Create Tests
        </Button>
        <Button variant="outline" className="rounded-3xl" onClick={() => router.push('/notebook')}>
          <NotebookPen size={15} className="text-primary" />
          Discussion notebook
        </Button>
      </div>
    </div>
  )
}

