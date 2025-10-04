"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Plus, Menu, Book, BookOpen, NotebookText, NotebookPen, Hash } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/card";
import { ScrollArea } from "../../components/ui/scroll-area";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/components/ui/utils";
import { Loader } from "@/components/ui/loader";

interface AssistantRoomContextType {
    currentRoom: Record<string, any> | null;
    setCurrentRoom: (room: Record<string, any> | null) => void;
    roomList: Record<string, any>[] | null;
    setRoomList: (roomList: Record<string, any>[] | null) => void;
}

const AssistantRoomContext = createContext<AssistantRoomContextType | undefined>(undefined);

export const AssistantRoomLayout = ({ children }: { children: React.ReactNode }) => {

    const router = useRouter();
    const searchParams = useSearchParams();
    const roomId = searchParams.get('room');
    const tabParam = searchParams.get('tab');

    const [sidebarCollapsed, setSidebarCollapsed] = useState(window.innerWidth < 1024);

    // fetch rooms
    const [roomList, setRoomList] = useState<Record<string, any>[] | null>(null);
    const [currentRoom, setCurrentRoom] = useState<Record<string, any> | null>(null);

    useEffect(() => {
        (async () => {
            try {
                await axios.get('/api/assistant/get-rooms')
                    .then(res => {
                        const list = res.data.data;
                        setRoomList(list);
                    })
            } catch (error) {

            }
        })();
    }, []);

    useEffect(() => {
        if (roomId && roomList) {
            const findRoom = roomList.find(e => e._id === roomId);
            if (findRoom) {
                setCurrentRoom(findRoom);
            }
        }
    }, [roomId, roomList]);

    // icons map for activity list
    const iconMap: Record<string, any> = {
        'course': <Book size={15} />,
        'lecture': <BookOpen size={15} />,
        'test': <NotebookText size={15} />,
        'noteBook': <NotebookPen size={15} />,
        'discussion': <Hash size={15} />,
    }
    return (
        <AssistantRoomContext.Provider value={{ setRoomList, currentRoom, setCurrentRoom, roomList }}>
            <div className={`min-h-screen bg-background flex transition-all duration-300`}>
                {/* Sidebar */}
                <div className={`fixed lg:sticky top-[62px] left-0 z-50 h-[calc(100vh-62px)] transition-all duration-300 flex flex-col shrink-0 overflow-x-hidden ${sidebarCollapsed ? "w-0" : "w-[100vw] sm:w-80"} bg-[var(--card)]`}>

                    {!sidebarCollapsed && (
                        <React.Fragment>
                            {/* Top Controls (Menu + Plus aligned) */}
                            <div className="flex items-center gap-2 p-3 py-5">
                                <Button variant="outline" className="h-10" onClick={() => setSidebarCollapsed(!sidebarCollapsed)} tooltip="Collapse sidebar">
                                    <Menu className="w-5 h-5" />
                                </Button>
                                {/* New Chat Button (without plus) */}
                                <Button className="justify-center w-full h-10" onClick={() => router.push('/assistant?tab=assistant')}>
                                    <Plus className="w-5 h-5" />
                                    <span>New Chat</span>
                                </Button>
                            </div>

                            {/* Sidebar Content */}
                            <ScrollArea className="flex-1 px-2">
                                <div className="space-y-2">
                                    <div className="text-[var(--text-light)] ml-2">Activities</div>
                                    {roomList === null &&
                                        <div className="flex items-center justify-center gap-2 mt-10">
                                            <Loader size={15} />
                                            <span className="text-[var(--text-light)]">Loading activities...</span>
                                        </div>
                                    }
                                    {roomList?.map((room, index) => (
                                        <Card
                                            key={index}
                                            className={cn(
                                                "p-3 cursor-pointer border-0 hover:bg-primary/10 bg-[var(--primary-transparent)] transition-colors",
                                                (roomId && room._id === currentRoom?._id) && "bg-primary/10"
                                            )}
                                            onClick={() => {
                                                setCurrentRoom(room);
                                                router.push(`/assistant?tab=${room.roomType}${room?.createType ? `&mode=${room.createType}` : ''}&room=${room._id}`);
                                                if (window.innerWidth <= 768)
                                                    setSidebarCollapsed(true);
                                            }}
                                        >
                                            <h3 className="flex items-center gap-2">
                                                <span className="text-primary">
                                                    {iconMap[room?.createType || room?.roomType]}
                                                </span>
                                                <h3 className="text-sm font-medium line-clamp-1">
                                                    {room.title}
                                                </h3>
                                            </h3>
                                        </Card>
                                    ))}
                                </div>
                            </ScrollArea>
                        </React.Fragment>
                    )}
                </div>

                <div className="w-full flex flex-col">
                    {/* Top Controls (Menu + Plus aligned) */}
                    {sidebarCollapsed &&
                        <div className="flex items-center gap-2 bg-background w-full p-2 fixed top-[62px] z-30">
                            <Button variant="outline" onClick={() => setSidebarCollapsed(!sidebarCollapsed)} tooltip="Open sidebar">
                                <Menu className="w-5 h-5" />
                            </Button>

                            {/* Plus visible only in collapsed */}
                            <Button variant="outline" onClick={() => router.push(`/assistant`)} tooltip="New discussion">
                                <Plus className="w-5 h-5" />
                            </Button>
                        </div>
                    }

                    {/* Main Content */}
                    <div className="flex-1">
                        {children}
                    </div>
                </div>
            </div>
        </AssistantRoomContext.Provider>
    )
};

export default AssistantRoomContext;
