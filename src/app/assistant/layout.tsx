"use client";
import React, { useState } from "react";
import { Plus, Menu } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/card";
import { ScrollArea } from "../../components/ui/scroll-area";

export default function assistantLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    // Collapse/Expand sidebar
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-background flex">
            {/* ---------------- Sidebar ---------------- */}
            <div>
                <div
                    className={` sticky top-[61px] left-0  z-40 transition-all duration-300 flex flex-col h-[calc(100vh-61px)]  ${sidebarCollapsed ? "w-0 flex flex-row items-start" : "w-80 !bg-[var(--card)] "
                        }`}
                >
                    {/* Sidebar Header: Collapse + Add */}
                    <div className="flex items-center justify-between mt-4  px-3">
                        {/* Collapse / Expand button */}
                        <Button
                            variant="outline"
                            className="border-primary/50"
                            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                        >
                            <Menu className="w-5 h-5" />
                        </Button>

                        {/* Add new conversation button (only visible when expanded) */}
                    </div>

                    {/* Collapsed State → Only Show Two Buttons */}
                    {sidebarCollapsed ? (
                        <div className="flex flex-col items-center justify-center gap-4 mt-4 ">
                            <Button
                                variant="outline"
                                className="border-primary/50 w-full "
                            // onClick={startNewConversation}
                            // title="New Chat"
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
                                        // onClick={startNewConversation}
                                        className="bg-primary/100 hover:bg-primary text-primary-foreground my-3 w-full h-12 flex justify-center items-center"
                                    >
                                        <Plus className="w-5 h-5 " />
                                        New Chat
                                    </Button>
                                )}
                                <div className="text-[var(--text-light)] ml-2">
                                    Activities
                                </div>
                                <Card
                                    // key={conversation.id}
                                    className={`p-3 cursor-pointer border-0 hover:bg-primary/10 bg-[var(--primary-transparent)] transition-colors group`}
                                // onClick={() => selectConversation(conversation.id)}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-sm font-medium line-clamp-1">
                                                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorum, atque!
                                            </h3>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </ScrollArea>
                    )}
                </div>
            </div>

            {/* Overlay for mobile */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {children}
        </div>

    )
}
