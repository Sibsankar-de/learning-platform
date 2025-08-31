"use client";
import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Sparkles,
  BookOpen,
  Users,
  Target,
  Lightbulb,
  MessageSquare,
  Plus,
  Menu,
  X,
  Clock,
  Trash2,
} from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/card";
import { Textarea } from "../../components/ui/textarea";
import { ScrollArea } from "../../components/ui/scroll-area";
import { Badge } from "../../components/ui/badge";
import { Separator } from "../../components/ui/separator";

interface Message {
  id: string;
  content: string;
  sender: "user" | "assistant";
  timestamp: Date;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export default function AssistantPage() {
  // Mock previous conversations
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "1",
      title: "React Hooks Explanation",
      messages: [
        {
          id: "1-1",
          content: "Can you explain React hooks to me?",
          sender: "user",
          timestamp: new Date(Date.now() - 86400000),
        },
        {
          id: "1-2",
          content:
            "React hooks are functions that let you use state and other React features in functional components...",
          sender: "assistant",
          timestamp: new Date(Date.now() - 86400000 + 1000),
        },
      ],
      createdAt: new Date(Date.now() - 86400000),
      updatedAt: new Date(Date.now() - 86400000 + 1000),
    },
    {
      id: "2",
      title: "JavaScript Array Methods",
      messages: [
        {
          id: "2-1",
          content: "What are the most important JavaScript array methods?",
          sender: "user",
          timestamp: new Date(Date.now() - 172800000),
        },
      ],
      createdAt: new Date(Date.now() - 172800000),
      updatedAt: new Date(Date.now() - 172800000),
    },
    {
      id: "3",
      title: "CSS Grid vs Flexbox",
      messages: [
        {
          id: "3-1",
          content: "When should I use CSS Grid vs Flexbox?",
          sender: "user",
          timestamp: new Date(Date.now() - 259200000),
        },
      ],
      createdAt: new Date(Date.now() - 259200000),
      updatedAt: new Date(Date.now() - 259200000),
    },
  ]);

  const [currentConversationId, setCurrentConversationId] = useState<
    string | null
  >(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Collapse/Expand sidebar
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Get current messages
  const currentConversation = conversations.find(
    (c) => c.id === currentConversationId
  );
  const messages = currentConversation ? currentConversation.messages : [];

  const simulateTypingResponse = (
    userMessage: string,
    conversationId: string
  ) => {
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const responses = [
        "That's a great question! Let me break this down for you step by step...",
        "I'd be happy to help you with that. Here's what I recommend...",
        "Based on your question, here are some key points to consider...",
        "Excellent topic to explore! Let me provide you with a comprehensive explanation...",
        "I understand you're looking for clarity on this. Here's my detailed response...",
      ];

      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];

      const newMessage: Message = {
        id: Date.now().toString(),
        content:
          randomResponse +
          " This is a simulated response for demonstration purposes. In a real implementation, this would connect to an AI service.",
        sender: "assistant",
        timestamp: new Date(),
      };

      // Update the conversation with new message
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === conversationId
            ? {
                ...conv,
                messages: [...conv.messages, newMessage],
                updatedAt: new Date(),
              }
            : conv
        )
      );
      setIsTyping(false);
    }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    let conversationId = currentConversationId;

    // If no current conversation, create a new one
    if (!conversationId) {
      conversationId = Date.now().toString();
      const newConversation: Conversation = {
        id: conversationId,
        title:
          inputValue.length > 30
            ? inputValue.substring(0, 30) + "..."
            : inputValue,
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setConversations((prev) => [newConversation, ...prev]);
      setCurrentConversationId(conversationId);
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    // Update the conversation with new message
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === conversationId
          ? {
              ...conv,
              messages: [...conv.messages, newMessage],
              updatedAt: new Date(),
            }
          : conv
      )
    );

    simulateTypingResponse(inputValue, conversationId);
    setInputValue("");
  };

  const handlePresetPrompt = (prompt: string) => {
    setInputValue(prompt);
    textareaRef.current?.focus();
  };

  const startNewConversation = () => {
    setCurrentConversationId(null);
    setIsSidebarOpen(false);
  };

  const selectConversation = (conversationId: string) => {
    setCurrentConversationId(conversationId);
    setIsSidebarOpen(false);
  };

  const deleteConversation = (conversationId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConversations((prev) =>
      prev.filter((conv) => conv.id !== conversationId)
    );
    if (currentConversationId === conversationId) {
      setCurrentConversationId(null);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="min-h-screen bg-background flex">
      {/* ---------------- Sidebar ---------------- */}
      <div
        className={`fixed top-0 left-0  z-50 transition-all duration-300   flex flex-col  h-[93vh] mt-[7vh] bg-purple-950/15  ${
          sidebarCollapsed ? "w-0" : "w-80"
        }`}
      >
        {/* Sidebar Header: Collapse + Add */}
        <div className="flex items-center justify-between mt-4  px-3">
          {/* Collapse / Expand button */}
          <Button
            variant="outline"
            className="border-primary/50"
            size="icon"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            <Menu className="w-5 h-5" />
          </Button>

          {/* Add new conversation button (only visible when expanded) */}
        </div>

        {/* Collapsed State → Only Show Two Buttons */}
        {sidebarCollapsed ? (
          <div className="flex flex-col items-center gap-4 mt-4 ">
            <Button
              variant="outline"
              className="border-primary/50 top-[8.5vh] left-[7vh] fixed z-50"
              size="icon"
              onClick={startNewConversation}
              title="New Chat"
            >
              <Plus className="w-5 h-5" />
            </Button>
          </div>
        ) : (
          /* Expanded State → Show Chat List */
          <ScrollArea className="flex-1 px-2">
            <div className="space-y-2 p-2">
              {!sidebarCollapsed && (
                <Button
                  onClick={startNewConversation}
                  className="bg-primary/100 hover:bg-primary text-primary-foreground my-3 w-full h-12"
                >
                  <Plus className="w-5 h-5 " />
                  New Chat
                </Button>
              )}
              {conversations.map((conversation) => (
                <Card
                  key={conversation.id}
                  className={`p-3 cursor-pointer hover:bg-primary/10 transition-colors group border-dashed ${
                    currentConversationId === conversation.id
                      ? "bg-primary/10 border-primary/30"
                      : ""
                  }`}
                  onClick={() => selectConversation(conversation.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium truncate">
                        {conversation.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {conversation.updatedAt.toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {conversation.messages.length} messages
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </ScrollArea>
        )}
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      {/* Main Content */}
      <div className="flex-1 flex flex-col  ">
        {/* Chat Content */}
        <div className="flex-1 flex flex-col">
          {/* Chat Messages */}
          <ScrollArea className="flex-1 px-4 py-6">
            <div
              ref={scrollAreaRef}
              className="max-w-4xl mx-auto space-y-6  sm:mt-12 "
            >
              {messages &&
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`flex gap-3 max-w-[80%]  ${
                        message.sender === "user" ? "flex-row-reverse" : ""
                      }`}
                    >
                      {/* Avatar */}
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0  ${
                          message.sender === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-gradient-to-br from-primary to-purple-600 text-white"
                        }`}
                      >
                        {message.sender === "user" ? (
                          <div className="w-4 h-4 bg-white rounded-full"></div>
                        ) : (
                          <Sparkles className="w-4 h-4" />
                        )}
                      </div>

                      {/* Message Bubble */}
                      <div
                        className={`rounded-2xl px-4 py-3 ${
                          message.sender === "user"
                            ? "bg-secondary/40 border  ml-4"
                            : "linear-background border border-border mr-4"
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{message.content}</p>
                        <p
                          className={`text-xs mt-2 ${
                            message.sender === "user"
                              ? "text-muted-foreground/70"
                              : "text-muted-foreground"
                          }`}
                        >
                          {message.timestamp.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-[80%]">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-600 text-white flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="bg-card border border-border rounded-2xl px-4 py-3 mr-4">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Preset Prompts - Show only when there's just the welcome message */}
              {messages.length === 0 && (
                <div className="flex justify-start mt-12">
                  <div className="flex gap-3 max-w-[80%]">
                    {/* Default Assistant Welcome Message */}
                    <div
                      className=" w-screen rounded-2xl px-4 py-3 mr-2 flex flex-col justify-center  mt-[14vh] 
      ml-2"
                    >
                      <p
                        className="whitespace-pre-wrap text-[6rem] font-bold font-serif 
        bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text  "
                      >
                        Hello Harsh !
                      </p>
                      <p className="whitespace-pre-wrap text-[2rem] ">
                        I'm your AI Assistant!
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Dummy div to anchor scroll position */}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div
            className={`transition-all duration-1200 ${
              messages.length === 0
                ? "flex-2 flex items-start  justify-start" // Centered when no messages
                : " bg-background/80 backdrop-blur-sm sticky bottom-0" // Stick to bottom when messages
            }`}
          >
            <div
              className={`max-w-4xl w-full mx-auto px-4  ${
                messages.length === 0 ? "py-0" : "py-5"
              }`}
            >
              <div className="flex gap-3 items-end  ">
                <div className="flex-1 relative ">
                  <Textarea
                    ref={textareaRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Ask me anything about your courses..."
                    className="min-h-[55px] max-h-32 resize-none rounded-full  focus:border-primary transition-colors pt-5 pl-5 
          border-none  linear-background  "
                    disabled={isTyping}
                  />
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="h-[52px] w-[82px] rounded-full flex justify-center items-center"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
