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
    <div className="flex-1 flex flex-col mt-2 sm:mt-4">
      {/* Chat Content */}
      <div className="flex-1 flex flex-col">
        <ScrollArea className="flex-1 px-3 sm:px-4 py-4 sm:py-6">
          <div
            ref={scrollAreaRef}
            className="max-w-4xl mx-auto space-y-6 sm:mt-12"
          >
            {/* Assistant Welcome */}
            {messages?.length === 0 && (
              <div className="flex justify-center sm:justify-start mt-6 sm:mt-12 px-3 sm:px-6">
  <div className="flex gap-3 w-full max-w-[95%] sm:max-w-[80%]">
    <div className="w-full rounded-2xl px-3 sm:px-6 py-4 flex flex-col justify-center mt-[8vh] sm:mt-[12vh] lg:mt-[14vh]">
      <p className="whitespace-pre-wrap text-[2.9rem] sm:text-5xl lg:text-7xl font-bold font-serif bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text text-center sm:text-left leading-snug">
        Hello Harsh !
      </p>
      <p className="whitespace-pre-wrap text-[1.315rem] sm:text-xl lg:text-2xl mt-3 text-center sm:text-left text-muted-foreground">
        I'm your AI Assistant!
      </p>
    </div>
  </div>
</div>
            )}

            {/* Typing Indicator */}
            {isTyping && <TypingIndicator />}

            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div
          className={`transition-all duration-500 ${
            messages?.length === 0
              ? "flex-2 flex items-start justify-start"
              : "sticky bottom-2 sm:bottom-4"
          }`}
        >
          <div className="bg-background/80 w-full backdrop-blur-sm">
            <div
              className={`max-w-4xl w-full mx-auto px-2 sm:px-4 ${
                messages?.length === 0 ? "py-0" : "py-3 sm:py-5"
              }`}
            >
              <div className="flex items-end sm:items-center justify-center linear-background p-2 sm:p-3 rounded-[10px] gap-2 sm:gap-3">
  {/* Input Box */}
  <div className="flex-1 relative rounded-[10px] transition-colors p-2 sm:p-4 linear-background min-h-[60px] sm:min-h-[80px]">
    <textarea
      ref={textareaRef}
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      onKeyDown={handleKeyPress}
      placeholder="Ask me anything about your courses..."
      className="w-full resize-none rounded-[10px] border-none outline-none text-sm sm:text-base lg:text-lg p-2 sm:p-3 bg-transparent leading-relaxed"
      disabled={isTyping}
    />

    {/* Action Buttons */}
    <div className="flex items-center gap-3 mt-2 sm:mt-3 flex-wrap">
      <button className="h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 hover:bg-primary/20 rounded-[10px] flex items-center justify-center">
        <Plus className="w-5 h-5 sm:w-5 sm:h-5" />
      </button>
      <button className="h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 hover:bg-primary/20 rounded-[10px] flex items-center justify-center">
        <Hash className="w-5 h-5 sm:w-5 sm:h-5" />
      </button>
    </div>
  </div>

  {/* Send Button */}
  <Button
    onClick={handleSendMessage}
    disabled={!inputValue.trim() || isTyping}
    className="h-[109px] sm:h-[80px] lg:h-[100px] w-[42px] sm:w-[50px] lg:w-[56px] rounded-[10px] flex justify-center items-center bg-red-600"
  >
    <ArrowUpFromDot className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
  </Button>
</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const TypingIndicator = () => (
  <div className="flex justify-start">
    <div className="flex gap-3 max-w-[80%]">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-600 text-white flex items-center justify-center flex-shrink-0">
        <Sparkles className="w-4 h-4" />
      </div>
      <div className="bg-card border border-border rounded-2xl px-3 sm:px-4 py-2 sm:py-3 mr-2 sm:mr-4">
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100"></div>
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200"></div>
        </div>
      </div>
    </div>
  </div>
);

const UserChatBox = ({ message }: { message: Record<string, any> }) => (
  <div className="flex justify-end">
    <div className="flex gap-3 max-w-[80%] flex-row-reverse">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-primary text-primary-foreground">
        <Avatar />
      </div>
      <div className="rounded-2xl px-3 sm:px-4 py-2 sm:py-3 bg-secondary/40 border ml-2 sm:ml-4">
        <p className="whitespace-pre-wrap text-sm sm:text-base">
          {message.content}
        </p>
      </div>
    </div>
  </div>
);
