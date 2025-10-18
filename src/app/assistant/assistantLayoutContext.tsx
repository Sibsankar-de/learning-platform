"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Plus, Menu, Book, BookOpen, NotebookText, NotebookPen, Hash, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/card";
import { ScrollArea } from "../../components/ui/scroll-area";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/components/ui/utils";
import { Loader } from "@/components/ui/loader";
import { PopupBox } from "@/components/PopupBox";
import { toast } from "react-toastify";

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

    // handle room deletion 
    const [deleteRoomId, setDeleteRoomId] = useState<string | null>(null);
    const [isRemoving, setIsRemoving] = useState(false);
    const handleRoomRemove = async () => {
        if (!deleteRoomId) return;
        try {
            setIsRemoving(true);
            await axios.post('/api/assistant/remove-room', { roomId: deleteRoomId })
                .then(() => {
                    // remove the room
                    setRoomList(prev => [...(prev?.filter((e: any) => e._id !== deleteRoomId) || [])]);
                });
        } catch (error) {
            toast.error("Failed to remove the room");
        }
        setIsRemoving(false);
        setDeleteRoomId(null);
    }

    return (
        <AssistantRoomContext.Provider value={{ setRoomList, currentRoom, setCurrentRoom, roomList }}>
            <div className={`h-[calc(100dvh-62px)] bg-background flex transition-all duration-300`}>
                {/* Sidebar */}
                <div className={`fixed lg:sticky top-[62px] left-0 z-50 h-[calc(100vh-62px)] transition-all duration-300 flex flex-col shrink-0 overflow-x-hidden ${sidebarCollapsed ? "w-0" : "w-[80vw] sm:w-80"} bg-[var(--card)]`}>

                    {!sidebarCollapsed && (
                        <React.Fragment>
                            {/* Top Controls (Menu + Plus aligned) */}
                            <div className="flex items-center gap-2 p-3 py-5">
                                <Button variant="outline" className="h-10" onClick={() => setSidebarCollapsed(!sidebarCollapsed)} tooltip="Collapse sidebar">
                                    <Menu className="w-5 h-5" />
                                </Button>
                                {/* New Chat Button (without plus) */}
                                <Button className="justify-center w-full h-10" onClick={() => router.push('/assistant?tab=ask')}>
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
                                        <RoomItemComponent
                                            key={index}
                                            roomId={roomId}
                                            currentRoom={currentRoom}
                                            room={room}
                                            onClickRoom={() => {
                                                const askFor = room?.askFor;
                                                setCurrentRoom(room);
                                                router.push(`/assistant?tab=${room.roomType}${room?.createType ? `&mode=${room.createType}` : ''}&room=${room._id}${askFor ? `&contentType=${askFor.contentType}&contentId=${askFor.contentId}` : ""}`);
                                                if (window.innerWidth <= 768)
                                                    setSidebarCollapsed(true);
                                            }}
                                            onClickRemove={(id) => {
                                                setDeleteRoomId(id);
                                            }}
                                            isRemoving={isRemoving}
                                        />
                                    ))}
                                </div>
                            </ScrollArea>
                        </React.Fragment>
                    )}
                </div>

                {/* Bg overlay for mobile devices */}
                {(!sidebarCollapsed && window.innerWidth < 1024) && <div className="fixed top-[62px] left-0 h-[calc(100dvh-62px)] w-screen bg-black/20 backdrop-blur-[5px] z-30" onClick={() => setSidebarCollapsed(true)} />}

                <div className={cn("w-full", (!sidebarCollapsed && window.innerWidth < 1024) && "origin-right scale-90 transition-all duration-200")} >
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

            {/* Delete confirmation popup */}
            <PopupBox openState={deleteRoomId ? true : false} onClose={() => setDeleteRoomId(null)} className="space-y-6 px-6 w-[25em] max-sm:w-[90vw]">
                <div>
                    <h5 className="text-2xl font-semibold mb-2">Comfirm to Remove!</h5>
                    <p className="text-sm">You can not recover this room chats after deletion! Courses or Tests will not be deleted by this action</p>
                </div>
                <div className="flex items-center gap-2 justify-end">
                    <Button variant="none" onClick={() => setDeleteRoomId(null)} disabled={isRemoving}>
                        Cancel
                    </Button>
                    <Button variant="outline" className="text-red-400" onClick={handleRoomRemove} disabled={isRemoving}>
                        <Trash2 size={15} />
                        <span>Remove</span>
                    </Button>
                </div>
            </PopupBox>
        </AssistantRoomContext.Provider>
    )
};

const RoomItemComponent = ({ roomId, room, currentRoom, onClickRoom, onClickRemove, isRemoving }: { roomId: string | null, room: Record<string, any>, currentRoom: Record<string, any> | null, onClickRoom: () => void, onClickRemove: (id: string) => void, isRemoving: boolean }) => {

    const [isHovered, setIsHovered] = useState(false);

    // icons map for activity list
    const iconMap: Record<string, any> = {
        'course': <Book size={15} />,
        'lecture': <BookOpen size={15} />,
        'test': <NotebookText size={15} />,
        'noteBook': <NotebookPen size={15} />,
        'ask': <Hash size={15} />,
    }
    return (
        <>
            <Card
                className={cn(
                    "p-3 cursor-pointer border-0 hover:bg-primary/10 bg-[var(--primary-transparent)] transition-colors relative flex items-center flex-row",
                    (roomId && room._id === currentRoom?._id) && "bg-primary/30"
                )}
                onClick={onClickRoom}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <div className="flex items-center gap-2">
                    <span className="text-primary">
                        {iconMap[room?.createType || room?.roomType]}
                    </span>
                    <h3 className="text-sm font-medium line-clamp-1">
                        {room.title}
                    </h3>
                </div>
                {/* Room delete button */}
                {isHovered &&
                    <div className="absolute right-1 h-[calc(100%-5px)]">
                        <Button
                            variant="none"
                            className="bg-[var(--card)] p-1 text-red-400 w-10 h-full flex items-center justify-center rounded-xl"
                            tooltip="Remove room"
                            disabled={isRemoving}
                            onClick={(e) => {
                                e.stopPropagation();
                                onClickRemove(room._id)
                            }}
                        >
                            <Trash2 size={15} />
                        </Button>
                    </div>
                }
            </Card>


        </>
    )
}

export default AssistantRoomContext;
