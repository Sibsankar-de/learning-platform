"use client";
import React, { useState } from "react";
import { Plus, Menu } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/card";
import { ScrollArea } from "../../components/ui/scroll-area";

export default function AssistantLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div
      className={`min-h-screen bg-background flex transition-all duration-300 ${
        !sidebarCollapsed ? "overflow-x-hidden" : ""
      }`}
    >
      {/* Sidebar */}
      <div
        className={`fixed lg:sticky top-[61px] left-0 z-50 h-[calc(100vh-61px)] transition-all duration-300 flex flex-col shrink-0
        ${sidebarCollapsed ? "w-0" : "w-[100vw] sm:w-64 md:w-80"} bg-[var(--card)]`}
      >
        {/* Top Controls (Menu + Plus aligned) */}
        <div className="flex items-center gap-2 px-[10.2px] pt-[10.2px]">
          <Button
            variant="outline"
            className="border-primary/50 pl-5 pr-5"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            <Menu className="w-5 h-5" />
          </Button>

          {/* Plus visible only in collapsed */}
          {sidebarCollapsed && (
            <Button variant="outline" className="border-primary/50 ">
              <Plus className="w-5 h-5" />
            </Button>
          )}
        </div>

        {/* Expanded Sidebar Content */}
        {!sidebarCollapsed && (
          <ScrollArea className="flex-1 px-2">
            <div className="space-y-2 p-2">
              {/* New Chat Button (without plus) */}
              <Button className="bg-primary/100 hover:bg-primary text-primary-foreground my-3 w-full h-12 flex justify-center items-center">
                New Chat
              </Button>

              <div className="text-[var(--text-light)] ml-2">Activities</div>

              <Card className="p-3 cursor-pointer border-0 hover:bg-primary/10 bg-[var(--primary-transparent)] transition-colors">
                <h3 className="text-sm font-medium line-clamp-1">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, atque!
                </h3>
              </Card>
            </div>
          </ScrollArea>
        )}
      </div>

      {/* Overlay for mobile when sidebar open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-10 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1">{children}</div>
    </div>
  );
}
