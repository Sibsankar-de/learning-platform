
"use client";
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, BookOpen, Users, Target, Lightbulb, MessageSquare, Plus, Menu, X, Clock, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/card';
import { Textarea } from '../../components/ui/textarea';
import { ScrollArea } from '../../components/ui/scroll-area';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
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
      id: '1',
      title: 'React Hooks Explanation',
      messages: [
        {
          id: '1-1',
          content: "Can you explain React hooks to me?",
          sender: 'user',
          timestamp: new Date(Date.now() - 86400000)
        },
        {
          id: '1-2',
          content: "React hooks are functions that let you use state and other React features in functional components...",
          sender: 'assistant',
          timestamp: new Date(Date.now() - 86400000 + 1000)
        }
      ],
      createdAt: new Date(Date.now() - 86400000),
      updatedAt: new Date(Date.now() - 86400000 + 1000)
    },
    {
      id: '2',
      title: 'JavaScript Array Methods',
      messages: [
        {
          id: '2-1',
          content: "What are the most important JavaScript array methods?",
          sender: 'user',
          timestamp: new Date(Date.now() - 172800000)
        }
      ],
      createdAt: new Date(Date.now() - 172800000),
      updatedAt: new Date(Date.now() - 172800000)
    },
    {
      id: '3',
      title: 'CSS Grid vs Flexbox',
      messages: [
        {
          id: '3-1',
          content: "When should I use CSS Grid vs Flexbox?",
          sender: 'user',
          timestamp: new Date(Date.now() - 259200000)
        }
      ],
      createdAt: new Date(Date.now() - 259200000),
      updatedAt: new Date(Date.now() - 259200000)
    }
  ]);

  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Get current messages
  const currentConversation = conversations.find(c => c.id === currentConversationId);
  const messages = currentConversation ? currentConversation.messages : [];

  const presetPrompts = [
    {
      icon: BookOpen,
      title: "Explain a concept",
      description: "Help me understand a difficult topic"
    },
    {
      icon: Target,
      title: "Study strategy",
      description: "Create a personalized study plan"
    },
    {
      icon: Lightbulb,
      title: "Practice questions",
      description: "Generate quiz questions for my course"
    },
    {
      icon: Users,
      title: "Group study tips",
      description: "Advice for collaborative learning"
    }
  ];

  const simulateTypingResponse = (userMessage: string, conversationId: string) => {
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const responses = [
        "That's a great question! Let me break this down for you step by step...",
        "I'd be happy to help you with that. Here's what I recommend...",
        "Based on your question, here are some key points to consider...",
        "Excellent topic to explore! Let me provide you with a comprehensive explanation...",
        "I understand you're looking for clarity on this. Here's my detailed response..."
      ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];

      const newMessage: Message = {
        id: Date.now().toString(),
        content: randomResponse + " This is a simulated response for demonstration purposes. In a real implementation, this would connect to an AI service.",
        sender: 'assistant',
        timestamp: new Date()
      };

      // Update the conversation with new message
      setConversations(prev => prev.map(conv =>
        conv.id === conversationId
          ? { ...conv, messages: [...conv.messages, newMessage], updatedAt: new Date() }
          : conv
      ));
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
        title: inputValue.length > 30 ? inputValue.substring(0, 30) + '...' : inputValue,
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setConversations(prev => [newConversation, ...prev]);
      setCurrentConversationId(conversationId);
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    // Update the conversation with new message
    setConversations(prev => prev.map(conv =>
      conv.id === conversationId
        ? { ...conv, messages: [...conv.messages, newMessage], updatedAt: new Date() }
        : conv
    ));

    simulateTypingResponse(inputValue, conversationId);
    setInputValue('');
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
    setConversations(prev => prev.filter(conv => conv.id !== conversationId));
    if (currentConversationId === conversationId) {
      setCurrentConversationId(null);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollElement = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollElement) {
        scrollElement.scrollTop = scrollElement.scrollHeight;
      }
    }
  }, [messages, isTyping]);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-80 bg-card border-r border-border transition-transform duration-300 ease-in-out `}>
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold">Chat History</span>
          </div>
          <Button
            variant="ghost"
            // className="lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* New Chat Button */}
        <div className="p-4">
          <Button
            onClick={startNewConversation}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Conversation
          </Button>
        </div>

        <Separator />

        {/* Conversations List */}
        <ScrollArea className="flex-1 px-2">
          <div className="space-y-2 p-2">
            {conversations.map((conversation) => (
              <Card
                key={conversation.id}
                className={`p-3 cursor-pointer hover:bg-purple-600 transition-colors group ${currentConversationId === conversation.id ? 'bg-primary/10 border-primary/30' : ''
                  }`}
                onClick={() => selectConversation(conversation.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium truncate">{conversation.title}</h3>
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
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}

        <Button
          variant="ghost"
          className="w-18 h-12 m-3 flex justify-center items-center "
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </Button>
        {/* <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="px-4 py-4">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                // className="lg:hidden"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">
                  {currentConversation ? currentConversation.title : 'AI Teaching Assistant'}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {currentConversation ? 'Continue your conversation' : 'Your personal learning companion'}
                </p>
              </div>
              <Badge variant="secondary" className="ml-auto">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Online
              </Badge>
            </div>
          </div>
        </div> */}

        {/* Chat Content */}
        <div className="flex-1 flex flex-col">
          {/* Chat Messages */}
          <ScrollArea ref={scrollAreaRef} className="flex-1 px-4 py-6">
            <div className="max-w-4xl mx-auto space-y-6  sm:mt-12 ">
              {messages && messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${message.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-gradient-to-br from-primary to-purple-600 text-white'
                      }`}>
                      {message.sender === 'user' ? (
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      ) : (
                        <Sparkles className="w-4 h-4" />
                      )}
                    </div>

                    {/* Message Bubble */}
                    <div className={`rounded-2xl px-4 py-3 ${message.sender === 'user'
                        ? 'bg-primary text-primary-foreground ml-4'
                        : 'bg-card border border-border mr-4'
                      }`}>
                      <p className="whitespace-pre-wrap">{message.content}</p>
                      <p className={`text-xs mt-2 ${message.sender === 'user'
                          ? 'text-primary-foreground/70'
                          : 'text-muted-foreground'
                        }`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Preset Prompts - Show only when there's just the welcome message */}
              {messages.length === 0 && (
                <div className="space-y-4">
                  <p className="text-center text-muted-foreground">Try asking me about:</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {presetPrompts.map((prompt, index) => (
                      <Card
                        key={index}
                        className="p-10 cursor-pointer hover:bg-accent/50 transition-colors border-dashed border-2 hover:border-primary/50 "
                        onClick={() => handlePresetPrompt(`${prompt.title}: ${prompt.description}`)}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <prompt.icon className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-medium text-sm">{prompt.title}</h3>
                            <p className="text-xs text-muted-foreground mt-1">{prompt.description}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="border-t border-border bg-background/80 backdrop-blur-sm  sticky bottom-2">
            <div className="max-w-4xl mx-auto px-4 py-4">
              <div className="flex gap-3 items-end">
                <div className="flex-1 relative">
                  <Textarea
                    ref={textareaRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyPress}

                    placeholder="Ask me anything about your courses...."
                    className="min-h-[55px] max-h-32 resize-none  rounded-xl border-border focus:border-primary transition-colors pt-5 "
                    disabled={isTyping}
                  />
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="h-[52px] w-[52px]  rounded-xl flex justify-center items-center"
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