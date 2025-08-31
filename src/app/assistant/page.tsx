"use client";
import React, { useState, useRef } from "react";
import { Sparkles, ArrowUpFromDot, Hash, Plus } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { ScrollArea } from "../../components/ui/scroll-area";
import { Avatar } from "@/components/ui/avatar";

export default function AssistantPage() {
  const [messages, setMessages] = useState<Record<string, any>[] | null>([]);

  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // handle message send
  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <React.Fragment>
      {/* Main Content */}
      <div className="flex-1 flex flex-col mt-4 ">
        {/* Chat Content */}
        <div className="flex-1 flex flex-col ">
          {/* Chat Messages */}
          <ScrollArea className="flex-1 px-4 py-6">
            <div
              ref={scrollAreaRef}
              className="max-w-4xl mx-auto space-y-6  sm:mt-12 "
            >
              {/* <UserChatBox message={{}} /> */}

              {/* Typing Indicator */}
              {isTyping && <TypingIndicator />}

              {/* Preset Prompts - Show only when there's just the welcome message */}
              {messages?.length === 0 && (
                <div className="flex justify-start mt-12">
                  <div className="flex gap-3 max-w-[80%]">
                    {/* Default Assistant Welcome Message */}
                    <div className=" w-screen rounded-2xl px-4 py-4 mr-2 flex flex-col justify-center  mt-[14vh] ">
                      <p className="whitespace-pre-wrap text-[6rem] font-bold font-serif bg-gradient-to-r from-purple-500 via-pink-500 to-red-500  text-transparent bg-clip-text">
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
            className={`transition-all duration-400 ${
              messages?.length === 0
                ? "flex-2 flex items-start  justify-start" // Centered when no messages
                : "sticky bottom-0" // Stick to bottom when messages
            }`}
          >
            <div className="bg-background/80 w-full h-full backdrop-blur-sm ">
              <div
                className={`max-w-4xl w-full mx-auto px-4  ${
                  messages?.length === 0 ? "py-0" : "py-5"
                }`}
              >
                <div className="flex  items-center justify-center linear-background p-3 rounded-[10px]">
                  <div className="flex-1 relative rounded-[10px]   transition-colors pt-3 p-4  linear-background h-[13vh] ">
                    <textarea
                      name="textarea"
                      id="textarea"
                      ref={textareaRef}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={handleKeyPress}
                      placeholder="Ask me anything about your courses..."
                      className="min-h-[55px] max-h-32 w-[100%] resize-none  rounded-[10px] pt-5 pl-4  border-none outline-none  "
                      disabled={isTyping}
                    ></textarea>

                    <div className="h-10 w-20 my-1 rounded-[10px] flex items-center justify-center gap-1 p-1  ">
                      <button className="h-9 w-10 hover:bg-primary/20 rounded-[10px] flex items-center justify-center">
                        <Plus className="w-4 h-4" />
                      </button>

                      <button className="h-9 w-10 hover:bg-primary/20 rounded-[10px] flex items-center justify-center">
                        <Hash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    className="h-[123px] w-[52px] rounded-[10px] flex justify-center items-center ml-2 bg-red-600"
                  >
                    <ArrowUpFromDot />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

const TypingIndicator = () => (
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
);

const UserChatBox = ({ message }: { message: Record<string, any> }) => {
  return (
    <div className={`flex justify-end`}>
      <div className={`flex gap-3 max-w-[80%]  flex-row-reverse`}>
        {/* Avatar */}
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-primary text-primary-foreground`}
        >
          <Avatar />
        </div>

        {/* Message Bubble */}
        <div className={`rounded-2xl px-4 py-3 bg-secondary/40 border  ml-4`}>
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
    </div>
  );
};
